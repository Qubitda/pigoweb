"use client"

import { useEffect, useId, useRef } from "react"
import { useFocusTrap } from "@/lib/use-focus-trap"
import { useTranslations } from "next-intl"
import { X } from "lucide-react"
import { youtubeEmbedUrl } from "@/lib/videos"

type YoutubeModalProps = {
  id?: string
  videoId: string
  title: string
  subtitle?: string
  open: boolean
  onClose: () => void
}

export function YoutubeModal({
  id,
  videoId,
  title,
  subtitle,
  open,
  onClose,
}: YoutubeModalProps) {
  const t = useTranslations("common")
  const titleId = useId()
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  useFocusTrap(dialogRef, open, onClose)

  useEffect(() => {
    if (!open) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    closeButtonRef.current?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose()
    }

    document.addEventListener("keydown", onKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener("keydown", onKeyDown)
    }
  }, [open, onClose])

  if (!open || !videoId) return null

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-background/90 p-4 pb-[max(1rem,env(safe-area-inset-bottom))] backdrop-blur-sm sm:p-6"
      onClick={onClose}
      role="presentation"
    >
      <div
        ref={dialogRef}
        id={id}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative w-full max-w-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative overflow-hidden rounded-xl border border-border bg-card shadow-2xl">
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            className="absolute end-2 top-2 z-10 inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg bg-background/80 text-muted-foreground backdrop-blur-sm transition-colors hover:text-foreground"
            aria-label={t("close")}
          >
            <X className="h-5 w-5" />
          </button>
          <iframe
            src={youtubeEmbedUrl(videoId, true)}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            className="aspect-video w-full bg-black"
          />
        </div>
        {subtitle ? (
          <p id={titleId} className="mt-3 text-center text-sm text-muted-foreground">
            {subtitle}
          </p>
        ) : (
          <p id={titleId} className="sr-only">
            {title}
          </p>
        )}
      </div>
    </div>
  )
}
