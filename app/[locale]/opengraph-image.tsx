import { getTranslations } from "next-intl/server"
import { renderOgImage, ogImageContentType, ogImageSize } from "@/lib/og-image"

export const runtime = "edge"
export const alt = "Pigomass — Tourism ERP & Travel Software"
export const size = ogImageSize
export const contentType = ogImageContentType

type Props = {
  params: Promise<{ locale: string }>
}

export default async function LocaleOpenGraphImage({ params }: Props) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: "meta" })

  return renderOgImage(t("title"), t("description"))
}
