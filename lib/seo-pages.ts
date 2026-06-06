export const SEO_PAGE_SLUGS = [
  "tourism-erp",
  "tour-operator-software",
  "dmc-software",
  "travel-agency-software",
] as const

export type SeoPageSlug = (typeof SEO_PAGE_SLUGS)[number]

export const SEO_PAGE_KEYS: Record<SeoPageSlug, string> = {
  "tourism-erp": "tourismErp",
  "tour-operator-software": "tourOperator",
  "dmc-software": "dmcSoftware",
  "travel-agency-software": "travelAgency",
}

export function isSeoPageSlug(slug: string): slug is SeoPageSlug {
  return SEO_PAGE_SLUGS.includes(slug as SeoPageSlug)
}

export function seoPagePath(slug: SeoPageSlug) {
  return `/solutions/${slug}`
}
