"use client"

import { useTranslations } from "next-intl"
import { ArrowRight, Sparkles } from "lucide-react"
import { cn } from "@/lib/utils"

export function HeroOffer({ className }: { className?: string }) {
  const t = useTranslations("promo.offer")

  return (
    <a
      href="#contact"
      title={t("disclaimer")}
      className={cn(
        "group relative block w-full overflow-hidden rounded-2xl transition-transform md:hover:scale-[1.02]",
        className
      )}
    >
      <div className="absolute -inset-px rounded-2xl bg-gradient-to-br from-accent via-accent/60 to-accent/20 opacity-90 blur-sm transition-opacity md:group-hover:opacity-100" />
      <div className="relative overflow-hidden rounded-2xl border border-accent/50 bg-gradient-to-br from-[#0d2840] via-card to-card shadow-[0_0_48px_rgba(91,196,233,0.35)]">
        <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-accent/20 blur-2xl" />
        <div className="absolute -bottom-6 -left-6 h-24 w-24 rounded-full bg-accent/10 blur-xl" />

        <div className="relative px-5 py-5 sm:px-7 sm:py-7">
          <div className="flex items-center justify-center gap-1.5 sm:justify-start">
            <Sparkles className="h-4 w-4 text-accent" aria-hidden />
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
              {t("badge")}
            </span>
          </div>

          <div className="mt-3 flex items-end justify-center gap-1 sm:mt-4 sm:justify-start">
            {t("from") ? (
              <span className="mb-2 text-sm font-medium text-muted-foreground sm:mb-3">
                {t("from")}
              </span>
            ) : null}
            <span className="text-5xl font-black tabular-nums leading-none tracking-tight text-white sm:text-6xl lg:text-7xl">
              {t("amount")}
            </span>
          </div>

          <p className="mt-1 text-center text-base font-semibold text-accent sm:text-start sm:text-lg">
            {t("period")}
          </p>

          <p className="mt-3 whitespace-pre-line text-center text-sm font-semibold leading-snug text-foreground sm:mt-4 sm:text-start sm:text-base">
            {t("headline")}
          </p>

          <div className="mt-4 flex min-h-11 items-center justify-center gap-2 rounded-xl bg-accent px-5 py-3 text-center text-sm font-bold text-white shadow-lg transition-colors sm:mt-5 sm:justify-between md:group-hover:bg-[#4ab8db]">
            <span>{t("cta")}</span>
            <ArrowRight className="h-4 w-4 shrink-0 transition-transform md:group-hover:translate-x-0.5 rtl:rotate-180 rtl:md:group-hover:-translate-x-0.5" />
          </div>

          <p className="mt-2 text-center text-xs leading-relaxed text-muted-foreground/70 sm:mt-3 sm:text-start">
            {t("disclaimer")}
          </p>
        </div>
      </div>
    </a>
  )
}
