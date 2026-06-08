"use client"

import { useId, useState } from "react"
import { useLocale, useTranslations } from "next-intl"
import { Play } from "lucide-react"
import { Logo } from "@/components/logo"
import { HeroOffer } from "@/components/hero-offer"
import { YoutubeModal } from "@/components/youtube-modal"
import { type Locale } from "@/i18n/config"
import { flowJustifyClass, flowTextClass, isRtlLocale } from "@/lib/locale-layout"
import { heroYoutubeVideoId } from "@/lib/videos"
import { cn } from "@/lib/utils"

export function Hero() {
  const t = useTranslations("hero")
  const tMeta = useTranslations("meta")
  const isRtl = isRtlLocale(useLocale() as Locale)
  const [videoOpen, setVideoOpen] = useState(false)
  const videoDialogId = useId()
  const titleEnd = t("titleEnd")

  return (
    <>
      <section id="hero" className="relative flex min-h-0 items-center justify-center overflow-hidden pt-20 pb-12 sm:pb-16 lg:min-h-screen lg:pb-24">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 end-1/4 h-[280px] w-[280px] rounded-full bg-accent/30 blur-[100px] sm:h-[400px] sm:w-[400px] sm:blur-[120px] lg:h-[500px] lg:w-[500px]" />
          <div className="absolute bottom-1/4 start-1/4 h-[220px] w-[220px] rounded-full bg-accent/20 blur-[80px] sm:h-[320px] sm:w-[320px] sm:blur-[100px] lg:h-[400px] lg:w-[400px]" />
        </div>

        <div className="relative mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-24">
          <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 sm:gap-10 md:gap-12 lg:flex-row lg:items-center lg:gap-14">
            <HeroOffer className="order-first w-full max-w-md shrink-0 md:max-w-sm lg:order-last lg:max-w-xs" />

            <div className={cn("order-last flex-1 lg:order-first", flowTextClass(isRtl))}>
              <div className={flowJustifyClass(isRtl, "mb-5 flex sm:mb-6 lg:justify-start")}>
                <Logo variant="cloud" size="hero" priority alt={tMeta("logoAlt")} />
              </div>

              <button
                type="button"
                onClick={() => setVideoOpen(true)}
                aria-expanded={videoOpen}
                aria-controls={videoDialogId}
                className="mb-5 inline-flex min-h-11 items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-2.5 text-sm font-medium text-accent transition-colors hover:border-accent/50 hover:bg-accent/15"
              >
                <Play className="h-3.5 w-3.5 fill-current" />
                {t("watchVideo")}
              </button>

              <h1 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl lg:text-6xl">
                <span className="block">{t("title")}</span>
                <span className="block text-accent">{t("titleHighlight")}</span>
                {titleEnd ? <span className="block">{titleEnd}</span> : null}
              </h1>

              <p
                className={cn(
                  "mt-4 max-w-xl text-base leading-relaxed text-muted-foreground sm:mt-5 sm:text-lg md:text-xl",
                  isRtl ? "me-0 ms-0" : "mx-auto lg:mx-0"
                )}
              >
                {t("description")}
              </p>
            </div>
          </div>
        </div>
      </section>

      <YoutubeModal
        id={videoDialogId}
        videoId={heroYoutubeVideoId}
        title={t("watchVideo")}
        subtitle={t("videoSubtitle")}
        open={videoOpen}
        onClose={() => setVideoOpen(false)}
      />
    </>
  )
}
