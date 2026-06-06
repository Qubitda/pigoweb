import type { Metadata } from "next"
import type { Locale } from "@/i18n/config"
import { locales } from "@/i18n/config"
import {
  absoluteUrl,
  languageAlternates,
  openGraphLocaleMap,
  siteName,
  siteUrl,
} from "@/lib/site"

type MetaTranslations = {
  title: string
  description: string
  keywords: string
}

type BuildPageMetadataOptions = {
  /** Path after locale, e.g. solutions/tourism-erp */
  path?: string
  ogImagePath?: string
  noIndex?: boolean
}

function ogImageUrl(path: string) {
  return path.startsWith("http") ? path : `${siteUrl}${path}`
}

export function buildPageMetadata(
  locale: Locale,
  meta: MetaTranslations,
  pathOrOptions: string | BuildPageMetadataOptions = ""
): Metadata {
  const options: BuildPageMetadataOptions =
    typeof pathOrOptions === "string" ? { path: pathOrOptions } : pathOrOptions

  const path = options.path ?? ""
  const url = absoluteUrl(locale, path)
  const keywords = meta.keywords.split(",").map((k) => k.trim())
  const verification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
  const ogImage = ogImageUrl(
    options.ogImagePath ?? `/${locale}/opengraph-image`
  )

  return {
    title: {
      absolute: meta.title,
    },
    description: meta.description,
    keywords,
    authors: [{ name: siteName, url: siteUrl }],
    creator: siteName,
    publisher: siteName,
    applicationName: siteName,
    category: "technology",
    ...(verification
      ? { verification: { google: verification } }
      : {}),
    alternates: {
      canonical: url,
      languages: languageAlternates(path),
    },
    openGraph: {
      type: "website",
      locale: openGraphLocaleMap[locale],
      alternateLocale: locales
        .filter((l) => l !== locale)
        .map((l) => openGraphLocaleMap[l]),
      url,
      siteName,
      title: meta.title,
      description: meta.description,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: meta.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: meta.title,
      description: meta.description,
      images: [
        ogImageUrl(
          options.ogImagePath
            ? options.ogImagePath.replace("/opengraph-image", "/twitter-image")
            : `/${locale}/twitter-image`
        ),
      ],
    },
    robots: options.noIndex
      ? { index: false, follow: true }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1,
          },
        },
    other: {
      "geo.region": "TR-34",
      "geo.placename": "Istanbul",
    },
  }
}

export function buildNotFoundMetadata(
  locale: Locale,
  title: string,
  description: string
): Metadata {
  return {
    title: { absolute: title },
    description,
    robots: { index: false, follow: true },
    alternates: {
      canonical: absoluteUrl(locale),
    },
  }
}
