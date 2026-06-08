import nodemailer from "nodemailer"

type ContactFormData = {
  name: string
  email: string
  company?: string
  message: string
  locale?: string
}

type SmtpConfig = {
  host: string
  user: string
  port: number
  to: string
  from: string
  pass?: string
  oauth?: {
    clientId: string
    clientSecret: string
    tenantId: string
    refreshToken: string
  }
}

function getSmtpConfig(): SmtpConfig | null {
  const host = process.env.SMTP_HOST
  const user = process.env.SMTP_USER
  const pass = process.env.SMTP_PASS
  const port = Number(process.env.SMTP_PORT || 587)
  const to = process.env.CONTACT_TO_EMAIL || "sales@pigomass.com"
  const from = process.env.SMTP_FROM || user

  const clientId = process.env.SMTP_OAUTH_CLIENT_ID
  const clientSecret = process.env.SMTP_OAUTH_CLIENT_SECRET
  const tenantId = process.env.SMTP_OAUTH_TENANT_ID
  const refreshToken = process.env.SMTP_OAUTH_REFRESH_TOKEN

  const hasOAuth = Boolean(clientId && clientSecret && tenantId && refreshToken)
  const hasBasicAuth = Boolean(pass)

  if (!host || !user || !from || (!hasOAuth && !hasBasicAuth)) {
    return null
  }

  return {
    host,
    user,
    port,
    to,
    from,
    ...(hasOAuth
      ? {
          oauth: {
            clientId: clientId!,
            clientSecret: clientSecret!,
            tenantId: tenantId!,
            refreshToken: refreshToken!,
          },
        }
      : { pass: pass! }),
  }
}

async function getMicrosoftAccessToken(oauth: NonNullable<SmtpConfig["oauth"]>) {
  const response = await fetch(
    `https://login.microsoftonline.com/${oauth.tenantId}/oauth2/v2.0/token`,
    {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        client_id: oauth.clientId,
        client_secret: oauth.clientSecret,
        refresh_token: oauth.refreshToken,
        grant_type: "refresh_token",
        scope: "https://outlook.office.com/SMTP.Send offline_access",
      }),
    }
  )

  if (!response.ok) {
    const body = await response.text()
    console.error("Microsoft OAuth token error:", response.status, body)
    const error = new Error("SMTP_AUTH_FAILED") as Error & { code?: string }
    error.code = "EAUTH"
    throw error
  }

  const data = (await response.json()) as { access_token?: string }
  if (!data.access_token) {
    const error = new Error("SMTP_AUTH_FAILED") as Error & { code?: string }
    error.code = "EAUTH"
    throw error
  }

  return data.access_token
}

function getResendConfig() {
  const apiKey = process.env.RESEND_API_KEY
  const from = process.env.RESEND_FROM || process.env.SMTP_FROM
  const to = process.env.CONTACT_TO_EMAIL || "sales@pigomass.com"

  if (!apiKey || !from) {
    return null
  }

  return { apiKey, from, to }
}

const localeLabels: Record<string, { subject: string; heading: string; name: string; email: string; company: string; message: string }> = {
  tr: {
    subject: "Pigomass İletişim Formu",
    heading: "Pigomass İletişim Formu",
    name: "Ad",
    email: "E-posta",
    company: "Şirket",
    message: "Mesaj",
  },
  en: {
    subject: "Pigomass Contact Form",
    heading: "Pigomass Contact Form",
    name: "Name",
    email: "Email",
    company: "Company",
    message: "Message",
  },
  de: {
    subject: "Pigomass Kontaktformular",
    heading: "Pigomass Kontaktformular",
    name: "Name",
    email: "E-Mail",
    company: "Unternehmen",
    message: "Nachricht",
  },
  es: {
    subject: "Formulario de contacto Pigomass",
    heading: "Formulario de contacto Pigomass",
    name: "Nombre",
    email: "Correo",
    company: "Empresa",
    message: "Mensaje",
  },
  ar: {
    subject: "نموذج اتصال Pigomass",
    heading: "نموذج اتصال Pigomass",
    name: "الاسم",
    email: "البريد الإلكتروني",
    company: "الشركة",
    message: "الرسالة",
  },
  ja: {
    subject: "Pigomass お問い合わせフォーム",
    heading: "Pigomass お問い合わせフォーム",
    name: "お名前",
    email: "メール",
    company: "会社名",
    message: "メッセージ",
  },
}

function getLabels(locale?: string) {
  return localeLabels[locale ?? ""] ?? localeLabels.en
}

async function sendViaResend(data: ContactFormData) {
  const config = getResendConfig()
  if (!config) {
    throw new Error("EMAIL_NOT_CONFIGURED")
  }

  const labels = getLabels(data.locale)
  const companyLine = data.company ? `${labels.company}: ${data.company}` : null
  const text = [
    `${labels.name}: ${data.name}`,
    `${labels.email}: ${data.email}`,
    companyLine,
    "",
    `${labels.message}:`,
    data.message,
  ]
    .filter(Boolean)
    .join("\n")

  const html = `
    <h2>${labels.heading}</h2>
    <p><strong>${labels.name}:</strong> ${escapeHtml(data.name)}</p>
    <p><strong>${labels.email}:</strong> ${escapeHtml(data.email)}</p>
    ${data.company ? `<p><strong>${labels.company}:</strong> ${escapeHtml(data.company)}</p>` : ""}
    <p><strong>${labels.message}:</strong></p>
    <p>${escapeHtml(data.message).replace(/\n/g, "<br>")}</p>
  `

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${config.apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: config.from,
      to: [config.to],
      reply_to: data.email,
      subject: `[Pigomass] ${data.name}${data.company ? ` - ${data.company}` : ""}`,
      text,
      html,
    }),
  })

  if (!response.ok) {
    const body = await response.text()
    console.error("Resend API error:", response.status, body)
    throw new Error("SEND_FAILED")
  }
}

async function sendViaSmtp(data: ContactFormData) {
  const config = getSmtpConfig()
  if (!config) {
    throw new Error("EMAIL_NOT_CONFIGURED")
  }

  const labels = getLabels(data.locale)
  const companyLine = data.company ? `${labels.company}: ${data.company}` : null
  const text = [
    `${labels.name}: ${data.name}`,
    `${labels.email}: ${data.email}`,
    companyLine,
    "",
    `${labels.message}:`,
    data.message,
  ]
    .filter(Boolean)
    .join("\n")

  const html = `
    <h2>${labels.heading}</h2>
    <p><strong>${labels.name}:</strong> ${escapeHtml(data.name)}</p>
    <p><strong>${labels.email}:</strong> ${escapeHtml(data.email)}</p>
    ${data.company ? `<p><strong>${labels.company}:</strong> ${escapeHtml(data.company)}</p>` : ""}
    <p><strong>${labels.message}:</strong></p>
    <p>${escapeHtml(data.message).replace(/\n/g, "<br>")}</p>
  `

  const transporter = nodemailer.createTransport({
    host: config.host,
    port: config.port,
    secure: config.port === 465,
    requireTLS: config.port === 587,
    auth: config.oauth
      ? {
          type: "OAuth2",
          user: config.user,
          accessToken: await getMicrosoftAccessToken(config.oauth),
        }
      : {
          user: config.user,
          pass: config.pass,
        },
  })

  await transporter.sendMail({
    from: config.from,
    to: config.to,
    replyTo: data.email,
    subject: `[Pigomass] ${data.name}${data.company ? ` - ${data.company}` : ""}`,
    text,
    html,
  })
}

export async function sendContactEmail(data: ContactFormData) {
  if (getResendConfig()) {
    await sendViaResend(data)
    return
  }

  await sendViaSmtp(data)
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;")
}
