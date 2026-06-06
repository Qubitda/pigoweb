import type { MetadataRoute } from "next"
import { defaultLocale, locales, localeHrefLang } from "@/i18n/config"
import { absoluteUrl, siteLastUpdated } from "@/lib/site"
import { SEO_PAGE_SLUGS, seoPagePath } from "@/lib/seo-pages"
import { LEGAL_PAGE_SLUGS, legalPagePath } from "@/lib/legal-pages"

function buildLanguageAlternates(path = "") {
  const languages = Object.fromEntries(
    locales.map((l) => [localeHrefLang[l], absoluteUrl(l, path)])
  )
  languages["x-default"] = absoluteUrl(defaultLocale, path)
  return languages
}

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = siteLastUpdated
  const entries: MetadataRoute.Sitemap = []

  for (const locale of locales) {
    entries.push({
      url: absoluteUrl(locale),
      lastModified,
      changeFrequency: "weekly",
      priority: locale === defaultLocale ? 1 : 0.9,
      alternates: { languages: buildLanguageAlternates() },
    })

    for (const slug of SEO_PAGE_SLUGS) {
      const path = seoPagePath(slug).slice(1)
      entries.push({
        url: absoluteUrl(locale, path),
        lastModified,
        changeFrequency: "monthly",
        priority: 0.8,
        alternates: { languages: buildLanguageAlternates(path) },
      })
    }

    for (const slug of LEGAL_PAGE_SLUGS) {
      const path = legalPagePath(slug).slice(1)
      entries.push({
        url: absoluteUrl(locale, path),
        lastModified,
        changeFrequency: "yearly",
        priority: 0.3,
        alternates: { languages: buildLanguageAlternates(path) },
      })
    }
  }

  return entries
}

export const dynamic = "force-static"
