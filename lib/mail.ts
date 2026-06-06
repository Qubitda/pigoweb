import nodemailer from "nodemailer"

export type ContactFormData = {
  name: string
  email: string
  company?: string
  message: string
  locale?: string
}

function getMailConfig() {
  const host = process.env.SMTP_HOST
  const user = process.env.SMTP_USER
  const pass = process.env.SMTP_PASS
  const port = Number(process.env.SMTP_PORT || 587)
  const to = process.env.CONTACT_TO_EMAIL || "sales@pigomass.com"
  const from = process.env.SMTP_FROM || user

  if (!host || !user || !pass || !from) {
    return null
  }

  return { host, user, pass, port, to, from }
}

export function isMailConfigured() {
  return getResendConfig() !== null || getMailConfig() !== null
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
  const config = getMailConfig()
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
    auth: {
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
