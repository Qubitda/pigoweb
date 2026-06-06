export const LEGAL_PAGE_SLUGS = ["privacy", "terms", "cookies"] as const

export type LegalPageSlug = (typeof LEGAL_PAGE_SLUGS)[number]

export function isLegalPageSlug(slug: string): slug is LegalPageSlug {
  return LEGAL_PAGE_SLUGS.includes(slug as LegalPageSlug)
}

export function legalPagePath(slug: LegalPageSlug) {
  return `/legal/${slug}`
}
