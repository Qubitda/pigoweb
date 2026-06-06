"use client"

import { useEffect, useState } from "react"
import { Analytics } from "@vercel/analytics/next"
import { GoogleAnalytics } from "@/components/google-analytics"
import {
  COOKIE_CONSENT_EVENT,
  hasAnalyticsConsent,
} from "@/lib/cookie-consent"

export function ConsentAwareAnalytics() {
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    const sync = () => setEnabled(hasAnalyticsConsent())
    const frame = requestAnimationFrame(sync)
    window.addEventListener(COOKIE_CONSENT_EVENT, sync)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener(COOKIE_CONSENT_EVENT, sync)
    }
  }, [])

  if (process.env.NODE_ENV !== "production" || !enabled) return null

  return (
    <>
      <Analytics />
      <GoogleAnalytics />
    </>
  )
}
