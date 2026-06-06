"use client"

import { useEffect, useRef, useState } from "react"
import { useFocusTrap } from "@/lib/use-focus-trap"
import { useTranslations } from "next-intl"
import { Link } from "@/i18n/navigation"
import { Button } from "@/components/ui/button"
import {
  COOKIE_CONSENT_EVENT,
  getStoredConsent,
  setStoredConsent,
  type CookieConsentValue,
} from "@/lib/cookie-consent"

export function CookieConsent() {
  const t = useTranslations("cookies.banner")
  const [visible, setVisible] = useState(false)
  const bannerRef = useRef<HTMLDivElement>(null)

  useFocusTrap(bannerRef, visible)

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      setVisible(getStoredConsent() === null)
    })
    return () => cancelAnimationFrame(frame)
  }, [])

  const handleChoice = (value: CookieConsentValue) => {
    setStoredConsent(value)
    setVisible(false)
  }

  useEffect(() => {
    const onConsentChange = () => setVisible(false)
    window.addEventListener(COOKIE_CONSENT_EVENT, onConsentChange)
    return () => window.removeEventListener(COOKIE_CONSENT_EVENT, onConsentChange)
  }, [])

  if (!visible) return null

  return (
    <div
      ref={bannerRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="cookie-consent-title"
      aria-describedby="cookie-consent-description"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-card/95 p-4 shadow-lg backdrop-blur-sm sm:p-6"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="max-w-2xl">
          <p id="cookie-consent-title" className="text-sm font-semibold text-foreground">
            {t("title")}
          </p>
          <p
            id="cookie-consent-description"
            className="mt-2 text-sm leading-relaxed text-muted-foreground"
          >
            {t("description")}{" "}
            <Link
              href="/legal/cookies"
              className="font-medium text-accent underline-offset-4 hover:underline"
            >
              {t("learnMore")}
            </Link>
          </p>
        </div>
        <div className="flex shrink-0 flex-col gap-2 sm:flex-row">
          <Button
            type="button"
            variant="outline"
            className="min-h-11"
            onClick={() => handleChoice("essential")}
          >
            {t("essentialOnly")}
          </Button>
          <Button
            type="button"
            className="min-h-11 bg-accent text-white hover:bg-accent/90"
            onClick={() => handleChoice("all")}
          >
            {t("acceptAll")}
          </Button>
        </div>
      </div>
    </div>
  )
}
