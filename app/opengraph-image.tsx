import { renderOgImage, ogImageContentType, ogImageSize } from "@/lib/og-image"

export const runtime = "edge"
export const alt = "Pigomass — Tourism ERP & Travel Software"
export const size = ogImageSize
export const contentType = ogImageContentType

export default function OpenGraphImage() {
  return renderOgImage(
    "Tourism ERP & Travel Software",
    "Reservations · Operations · Air Ticketing · Accounting — One Platform"
  )
}
