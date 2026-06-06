import { getTranslations } from "next-intl/server"
import { SEO_PAGE_KEYS, isSeoPageSlug } from "@/lib/seo-pages"
import { renderOgImage, ogImageContentType, ogImageSize } from "@/lib/og-image"

export const runtime = "edge"
export const size = ogImageSize
export const contentType = ogImageContentType

type Props = {
  params: Promise<{ locale: string; slug: string }>
}

export default async function SolutionOpenGraphImage({ params }: Props) {
  const { locale, slug } = await params

  if (!isSeoPageSlug(slug)) {
    const t = await getTranslations({ locale, namespace: "meta" })
    return renderOgImage(t("title"), t("description"))
  }

  const pageKey = SEO_PAGE_KEYS[slug]
  const meta = await getTranslations({ locale, namespace: `seoPages.${pageKey}.meta` })
  const page = await getTranslations({ locale, namespace: `seoPages.${pageKey}` })

  return renderOgImage(meta("title"), meta("description"), page("eyebrow"))
}
