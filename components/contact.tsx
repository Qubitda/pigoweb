"use client"

import { useRef, useState } from "react"
import { useLocale, useTranslations } from "next-intl"
import { Loader2, Mail, Phone, Send } from "lucide-react"
import { Link } from "@/i18n/navigation"
import { Button } from "@/components/ui/button"
import {
  TurnstileField,
  type TurnstileHandle,
} from "@/components/turnstile-widget"
import { contactWhatsAppUrl } from "@/lib/site"
import { getTurnstileSiteKey, isTurnstileRequired } from "@/lib/turnstile"
import { cn } from "@/lib/utils"

type FormStatus = "idle" | "loading" | "success" | "error"

const turnstileSiteKey = getTurnstileSiteKey()
const turnstileEnabled = isTurnstileRequired()

export function Contact() {
  const t = useTranslations("contact")
  const locale = useLocale()
  const turnstileRef = useRef<TurnstileHandle>(null)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
    website: "",
  })
  const [status, setStatus] = useState<FormStatus>("idle")
  const [errorKey, setErrorKey] = useState<string | null>(null)

  const updateField = (field: keyof typeof formData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    if (status === "success" || status === "error") {
      setStatus("idle")
      setErrorKey(null)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus("loading")
    setErrorKey(null)

    let turnstileToken: string | undefined

    if (turnstileEnabled) {
      try {
        turnstileToken = await turnstileRef.current?.run()
      } catch {
        setErrorKey("TURNSTILE_FAILED")
        setStatus("error")
        turnstileRef.current?.reset()
        return
      }

      if (!turnstileToken) {
        setErrorKey("TURNSTILE_REQUIRED")
        setStatus("error")
        turnstileRef.current?.reset()
        return
      }
    }

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          locale,
          turnstileToken,
        }),
      })

      const data = (await response.json()) as { error?: string }

      if (!response.ok) {
        setErrorKey(data.error || "SEND_FAILED")
        setStatus("error")
        if (
          data.error === "TURNSTILE_FAILED" ||
          data.error === "TURNSTILE_REQUIRED"
        ) {
          turnstileRef.current?.reset()
        }
        return
      }

      setFormData({ name: "", email: "", company: "", message: "", website: "" })
      turnstileRef.current?.reset()
      setStatus("success")
    } catch {
      setErrorKey("SEND_FAILED")
      setStatus("error")
      turnstileRef.current?.reset()
    }
  }

  const errorKeys = [
    "MISSING_FIELDS",
    "INVALID_EMAIL",
    "FIELD_TOO_LONG",
    "EMAIL_NOT_CONFIGURED",
    "SMTP_AUTH_FAILED",
    "RATE_LIMITED",
    "TURNSTILE_REQUIRED",
    "TURNSTILE_FAILED",
    "TURNSTILE_MISCONFIGURED",
    "SEND_FAILED",
  ] as const

  const errorMessage =
    errorKey &&
    errorKeys.includes(errorKey as (typeof errorKeys)[number])
      ? t(`form.errors.${errorKey as (typeof errorKeys)[number]}`)
      : errorKey
        ? t("form.errors.SEND_FAILED")
        : null

  return (
    <section
      id="contact"
      className="relative scroll-mt-20 bg-secondary/30 py-16 sm:py-20 lg:scroll-mt-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-accent">
              {t("title")}
            </p>
            <h2 className="mt-2 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              {t("subtitle")}
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              {t("description")}
            </p>

            <div className="mt-10 space-y-6">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent/10">
                  <Mail className="h-5 w-5 text-accent" />
                </div>
                <div>
                  <p className="font-medium text-foreground">
                    {t("info.email.title")}
                  </p>
                  <a
                    href="mailto:sales@pigomass.com"
                    dir="ltr"
                    className="inline-block text-muted-foreground transition-colors hover:text-accent"
                  >
                    {t("info.email.value")}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent/10">
                  <Phone className="h-5 w-5 text-accent" />
                </div>
                <div>
                  <p className="font-medium text-foreground">
                    {t("info.phone.title")}
                  </p>
                  <a
                    href={contactWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    dir="ltr"
                    className="inline-block text-muted-foreground transition-colors hover:text-accent"
                  >
                    {t("info.phone.value")}
                  </a>
                </div>
              </div>

              <p className="pt-4 text-sm text-muted-foreground">
                {t("responseTime")}
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-card p-5 sm:p-8">
            <form onSubmit={handleSubmit} className="relative space-y-6">
              <input
                type="text"
                name="website"
                value={formData.website}
                onChange={(e) => updateField("website", e.target.value)}
                className="hidden"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
              />

              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-sm font-medium text-foreground"
                >
                  {t("form.name")}
                </label>
                <input
                  type="text"
                  id="name"
                  value={formData.name}
                  onChange={(e) => updateField("name", e.target.value)}
                  className="w-full rounded-lg border border-border bg-background px-4 py-3 text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                  placeholder={t("form.namePlaceholder")}
                  autoComplete="name"
                  required
                  disabled={status === "loading"}
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-medium text-foreground"
                >
                  {t("form.email")}
                </label>
                <input
                  type="email"
                  id="email"
                  dir="ltr"
                  value={formData.email}
                  onChange={(e) => updateField("email", e.target.value)}
                  className="w-full rounded-lg border border-border bg-background px-4 py-3 text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                  placeholder={t("form.emailPlaceholder")}
                  autoComplete="email"
                  required
                  disabled={status === "loading"}
                />
              </div>

              <div>
                <label
                  htmlFor="company"
                  className="mb-2 block text-sm font-medium text-foreground"
                >
                  {t("form.company")}
                </label>
                <input
                  type="text"
                  id="company"
                  value={formData.company}
                  onChange={(e) => updateField("company", e.target.value)}
                  className="w-full rounded-lg border border-border bg-background px-4 py-3 text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                  placeholder={t("form.companyPlaceholder")}
                  autoComplete="organization"
                  disabled={status === "loading"}
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm font-medium text-foreground"
                >
                  {t("form.message")}
                </label>
                <textarea
                  id="message"
                  rows={4}
                  value={formData.message}
                  onChange={(e) => updateField("message", e.target.value)}
                  className="w-full resize-none rounded-lg border border-border bg-background px-4 py-3 text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                  placeholder={t("form.messagePlaceholder")}
                  required
                  disabled={status === "loading"}
                />
              </div>

              <p className="text-xs leading-relaxed text-muted-foreground">
                {t.rich("form.privacyNotice", {
                  link: (chunks) => (
                    <Link
                      href="/legal/privacy"
                      className="font-medium text-accent underline-offset-4 hover:underline"
                    >
                      {chunks}
                    </Link>
                  ),
                })}
              </p>

              {status === "success" && (
                <p
                  role="status"
                  aria-live="polite"
                  className="rounded-lg border border-accent/30 bg-accent/10 px-4 py-3 text-sm text-foreground"
                >
                  {t("form.success")}
                </p>
              )}

              {status === "error" && errorMessage && (
                <p
                  role="alert"
                  aria-live="assertive"
                  className="rounded-lg border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-foreground"
                >
                  {errorMessage}
                </p>
              )}

              <Button
                type="submit"
                disabled={status === "loading"}
                className={cn(
                  "w-full bg-accent py-6 text-white hover:bg-accent/90",
                  status === "loading" && "opacity-80"
                )}
              >
                {status === "loading" ? (
                  <>
                    <Loader2 className="me-2 h-4 w-4 animate-spin" />
                    {t("form.sending")}
                  </>
                ) : (
                  <>
                    {t("form.submit")}
                    <Send className="ms-2 h-4 w-4" />
                  </>
                )}
              </Button>

              {turnstileEnabled && (
                <TurnstileField
                  ref={turnstileRef}
                  siteKey={turnstileSiteKey}
                  language={locale}
                />
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
