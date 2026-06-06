import { notFound } from "next/navigation"
import type { Metadata } from "next"
import { getTranslations, setRequestLocale } from "next-intl/server"
import { routing } from "@/i18n/routing"
import type { Locale } from "@/i18n/config"
import { LegalPage } from "@/components/legal-page"
import { buildPageMetadata } from "@/lib/seo"
import {
  LEGAL_PAGE_SLUGS,
  isLegalPageSlug,
  legalPagePath,
  type LegalPageSlug,
} from "@/lib/legal-pages"

type Props = {
  params: Promise<{ locale: string; slug: string }>
}

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    LEGAL_PAGE_SLUGS.map((slug) => ({ locale, slug }))
  )
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params

  if (!isLegalPageSlug(slug)) {
    return {}
  }

  const t = await getTranslations({ locale, namespace: `legalPages.${slug}.meta` })

  return buildPageMetadata(
    locale as Locale,
    {
      title: t("title"),
      description: t("description"),
      keywords: t("keywords"),
    },
    legalPagePath(slug as LegalPageSlug).slice(1)
  )
}

export default async function LegalRoutePage({ params }: Props) {
  const { locale, slug } = await params

  if (!routing.locales.includes(locale as Locale) || !isLegalPageSlug(slug)) {
    notFound()
  }

  setRequestLocale(locale)

  return <LegalPage locale={locale} slug={slug as LegalPageSlug} />
}
