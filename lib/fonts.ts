import { Geist, Noto_Sans_Arabic, Noto_Sans_JP } from "next/font/google"
import { localeDirections, type Locale } from "@/i18n/config"

export const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
})

export const notoArabic = Noto_Sans_Arabic({
  variable: "--font-arabic",
  subsets: ["arabic"],
  weight: ["400", "700"],
  display: "swap",
})

export const notoJapanese = Noto_Sans_JP({
  variable: "--font-japanese",
  subsets: ["latin"],
  weight: ["400", "700"],
  preload: false,
  display: "swap",
  fallback: [
    "Hiragino Sans",
    "Hiragino Kaku Gothic ProN",
    "Yu Gothic UI",
    "Meiryo",
    "sans-serif",
  ],
})

export function localeFontFamily(locale: Locale) {
  if (locale === "ar") return "var(--font-arabic)"
  if (locale === "ja") return "var(--font-japanese)"
  return "var(--font-geist-sans)"
}

export function applyLocaleDocumentAttributes(locale: Locale) {
  const html = document.documentElement

  html.lang = locale
  html.dir = localeDirections[locale] ?? "ltr"
  document.body.style.fontFamily = localeFontFamily(locale)
}
