export const socialLinks = {
  linkedin: "https://tr.linkedin.com/company/pigomass",
  instagram: "https://www.instagram.com/pigomass/",
  youtube: "https://www.youtube.com/@Pigomass",
} as const

/** Main intro presentation — hero modal */
export const heroYoutubeVideoId = "95kpjlPZcvY"

export const productYoutubeVideos = [
  { id: "ZgkSnWlKbMU", key: "reservationOps" },
  { id: "8DDXfglepw4", key: "smartGuide" },
  { id: "H_mXjZKtiLA", key: "quotation" },
  { id: "3ApTxhtqIKM", key: "contract" },
  { id: "G84KP5JEQMA", key: "guideAdvance" },
  { id: "1K1mwbgURZg", key: "fpb" },
] as const

export type ProductVideoKey = (typeof productYoutubeVideos)[number]["key"]

/** English titles for video sitemap (locale-neutral crawl metadata) */
export const videoSeoTitles: Record<
  ProductVideoKey | "presentation",
  string
> = {
  presentation: "Pigomass Technology Presentation",
  reservationOps: "Reservation & Operation",
  smartGuide: "Tour Guide App (Smart Guide)",
  quotation: "Tour Quotations",
  contract: "Policy & Contract Management",
  guideAdvance: "Guide Advance & Account Closing",
  fpb: "Financial Planning & Budgeting",
}

export function youtubeWatchUrl(id: string) {
  return `https://www.youtube.com/watch?v=${id}`
}

export function youtubeEmbedUrl(id: string, autoplay = false) {
  const params = new URLSearchParams({
    rel: "0",
    modestbranding: "1",
    ...(autoplay ? { autoplay: "1" } : {}),
  })
  return `https://www.youtube-nocookie.com/embed/${id}?${params.toString()}`
}

export function youtubeThumbnailUrl(id: string) {
  return `https://i.ytimg.com/vi/${id}/hqdefault.jpg`
}
