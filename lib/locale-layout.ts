import { localeDirections, type Locale } from "@/i18n/config"
import { cn } from "@/lib/utils"

export function isRtlLocale(locale: Locale) {
  return localeDirections[locale] === "rtl"
}

/** Promo / hero copy: centered on mobile in LTR, start-aligned in RTL. */
export function flowTextClass(isRtl: boolean, className?: string) {
  return cn(isRtl ? "text-start" : "text-center sm:text-start", className)
}

export function flowJustifyClass(isRtl: boolean, className?: string) {
  return cn(isRtl ? "justify-start" : "justify-center sm:justify-start", className)
}
