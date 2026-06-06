import { notFound } from "next/navigation"
import type { Metadata } from "next"
import { getTranslations, setRequestLocale } from "next-intl/server"
import { routing } from "@/i18n/routing"
import type { Locale } from "@/i18n/config"
import { SeoLandingPage } from "@/components/seo-landing-page"
import { buildPageMetadata } from "@/lib/seo"
import {
  SEO_PAGE_KEYS,
  SEO_PAGE_SLUGS,
  isSeoPageSlug,
  seoPagePath,
  type SeoPageSlug,
} from "@/lib/seo-pages"

type Props = {
  params: Promise<{ locale: string; slug: string }>
}

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    SEO_PAGE_SLUGS.map((slug) => ({ locale, slug }))
  )
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params

  if (!isSeoPageSlug(slug)) {
    return {}
  }

  const pageKey = SEO_PAGE_KEYS[slug]
  const t = await getTranslations({ locale, namespace: `seoPages.${pageKey}.meta` })

  return buildPageMetadata(
    locale as Locale,
    {
      title: t("title"),
      description: t("description"),
      keywords: t("keywords"),
    },
    {
      path: seoPagePath(slug).slice(1),
      ogImagePath: `/${locale}/solutions/${slug}/opengraph-image`,
    }
  )
}

export default async function SolutionPage({ params }: Props) {
  const { locale, slug } = await params

  if (!routing.locales.includes(locale as Locale) || !isSeoPageSlug(slug)) {
    notFound()
  }

  setRequestLocale(locale)

  return <SeoLandingPage locale={locale} slug={slug as SeoPageSlug} />
}
