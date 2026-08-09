import { defaultLocale, locales, localeHrefLang, type Locale } from "@/i18n/config"

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://www.pigomass.com"

export const siteName = "Pigomass"

/** Content last updated — used for sitemap lastModified. */
export const siteLastUpdated = new Date("2026-06-01")

export const contactEmail = "sales@pigomass.com"

/** Personal mobile intentionally omitted from public site (privacy). */
export const contactPhone = ""

export const contactWhatsAppUrl = `mailto:${contactEmail}`

export const loginUrl = "https://demo.pigomass.com/"

export function localePath(locale: Locale, path = "") {
  const normalized = path.startsWith("/") ? path : path ? `/${path}` : ""
  return `/${locale}${normalized}`
}

export function absoluteUrl(locale: Locale, path = "") {
  return `${siteUrl}${localePath(locale, path)}`
}

export function languageAlternates(path = "") {
  const languages = Object.fromEntries(
    locales.map((locale) => [localeHrefLang[locale], absoluteUrl(locale, path)])
  ) as Record<string, string>

  languages["x-default"] = absoluteUrl(defaultLocale, path)
  return languages
}

export const openGraphLocaleMap: Record<Locale, string> = {
  tr: "tr_TR",
  en: "en_US",
  de: "de_DE",
  es: "es_ES",
  ar: "ar_AR",
  ja: "ja_JP",
}
