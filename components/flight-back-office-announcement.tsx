"use client"

import { useCallback, useEffect, useId, useRef, useState } from "react"
import { useTranslations } from "next-intl"
import { ArrowRight, Plane, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  COOKIE_CONSENT_EVENT,
  getStoredConsent,
} from "@/lib/cookie-consent"
import {
  dismissFlightBackOfficeAnnouncement,
  isFlightBackOfficeAnnouncementDismissed,
  isFlightBackOfficeAnnouncementEnabled,
} from "@/lib/product-announcement"
import { useFocusTrap } from "@/lib/use-focus-trap"
import { cn } from "@/lib/utils"

const OPEN_DELAY_MS = 800

export function FlightBackOfficeAnnouncement() {
  const t = useTranslations("announcement.flightBackOffice")
  const titleId = useId()
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const openTimerRef = useRef<number | null>(null)
  const [open, setOpen] = useState(false)
  const [entered, setEntered] = useState(false)

  const clearOpenTimer = useCallback(() => {
    if (openTimerRef.current !== null) {
      window.clearTimeout(openTimerRef.current)
      openTimerRef.current = null
    }
  }, [])

  const scheduleOpen = useCallback(() => {
    clearOpenTimer()
    openTimerRef.current = window.setTimeout(() => setOpen(true), OPEN_DELAY_MS)
  }, [clearOpenTimer])

  const close = useCallback((persist = false) => {
    clearOpenTimer()
    if (persist) {
      dismissFlightBackOfficeAnnouncement()
    }
    setEntered(false)
    setOpen(false)
  }, [clearOpenTimer])

  const scrollToEcosystem = useCallback(() => {
    close()
    requestAnimationFrame(() => {
      document.getElementById("ecosystem")?.scrollIntoView({ behavior: "smooth" })
    })
  }, [close])

  useFocusTrap(dialogRef, open, () => close())

  useEffect(() => {
    if (!isFlightBackOfficeAnnouncementEnabled()) return

    if (getStoredConsent() !== null && !isFlightBackOfficeAnnouncementDismissed()) {
      scheduleOpen()
    }

    const onConsent = () => {
      if (!isFlightBackOfficeAnnouncementDismissed()) {
        scheduleOpen()
      }
    }
    window.addEventListener(COOKIE_CONSENT_EVENT, onConsent)

    return () => {
      clearOpenTimer()
      window.removeEventListener(COOKIE_CONSENT_EVENT, onConsent)
    }
  }, [clearOpenTimer, scheduleOpen])

  useEffect(() => {
    if (!open) return

    const frame = requestAnimationFrame(() => setEntered(true))
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    closeButtonRef.current?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close()
    }

    document.addEventListener("keydown", onKeyDown)

    return () => {
      cancelAnimationFrame(frame)
      document.body.style.overflow = previousOverflow
      document.removeEventListener("keydown", onKeyDown)
    }
  }, [close, open])

  if (!isFlightBackOfficeAnnouncementEnabled() || !open) return null

  return (
    <div
      className={cn(
        "fixed inset-0 z-[90] flex items-center justify-center p-4 pb-[max(1rem,env(safe-area-inset-bottom))] transition-opacity duration-300",
        entered ? "bg-black/55 opacity-100" : "bg-black/0 opacity-0"
      )}
      onClick={() => close()}
      role="presentation"
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className={cn(
          "relative w-full max-w-md transition-all duration-300",
          entered ? "opacity-100" : "opacity-0"
        )}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="absolute -inset-px rounded-2xl bg-gradient-to-br from-accent via-accent/60 to-accent/20 opacity-90 blur-sm" />

        <div className="relative overflow-hidden rounded-2xl border border-accent/50 bg-gradient-to-br from-[#0d2840] via-card to-card px-5 py-6 shadow-[0_0_40px_rgba(91,196,233,0.3)] sm:px-7 sm:py-8">
          <div className="absolute -end-8 -top-8 h-28 w-28 rounded-full bg-accent/20 blur-2xl" />

          <button
            ref={closeButtonRef}
            type="button"
            onClick={() => close(true)}
            className="absolute end-2 top-2 z-10 inline-flex min-h-10 min-w-10 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-white/10 hover:text-foreground"
            aria-label={t("dismissAria")}
          >
            <X className="h-5 w-5" />
          </button>

          <p className="text-center text-sm font-bold uppercase tracking-[0.25em] text-accent sm:text-base">
            {t("badge")}
          </p>

          <div className="mx-auto mt-4 flex h-12 w-12 items-center justify-center rounded-xl bg-accent/15">
            <Plane className="h-6 w-6 text-accent" aria-hidden />
          </div>

          <h2
            id={titleId}
            className="mt-4 text-center text-2xl font-bold tracking-tight text-white sm:text-3xl"
          >
            {t("title")}
          </h2>

          <p className="mt-3 text-center text-sm leading-relaxed text-muted-foreground sm:text-base">
            {t("subtitle")}
          </p>

          <div className="mt-6 flex flex-col gap-2.5">
            <Button
              type="button"
              onClick={scrollToEcosystem}
              className="min-h-11 w-full bg-accent py-5 text-white hover:bg-accent/90"
            >
              {t("cta")}
              <ArrowRight className="ms-2 h-4 w-4 rtl:rotate-180" />
            </Button>
            <button
              type="button"
              onClick={() => close(true)}
              className="min-h-10 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {t("dismiss")}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
