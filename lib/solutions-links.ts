import type { SeoPageSlug } from "@/lib/seo-pages"
import { seoPagePath } from "@/lib/seo-pages"

export const SOLUTION_CARD_LINKS: Record<
  string,
  { type: "page"; slug: SeoPageSlug } | { type: "anchor"; href: string }
> = {
  inbound: { type: "page", slug: "tour-operator-software" },
  dmc: { type: "page", slug: "dmc-software" },
  mice: { type: "page", slug: "tourism-erp" },
  education: { type: "page", slug: "tourism-erp" },
  sports: { type: "page", slug: "tourism-erp" },
  health: { type: "page", slug: "travel-agency-software" },
}

export function solutionCardHref(key: string): string {
  const link = SOLUTION_CARD_LINKS[key]
  if (!link) return "#contact"
  if (link.type === "anchor") return link.href
  return seoPagePath(link.slug)
}
