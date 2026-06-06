import { locales } from "@/i18n/config"
import {
  heroYoutubeVideoId,
  productYoutubeVideos,
  videoSeoTitles,
  youtubeThumbnailUrl,
  youtubeWatchUrl,
} from "@/lib/videos"
import { absoluteUrl } from "@/lib/site"

export const dynamic = "force-static"

const ALL_VIDEOS = [
  { id: heroYoutubeVideoId, title: videoSeoTitles.presentation },
  ...productYoutubeVideos.map((video) => ({
    id: video.id,
    title: videoSeoTitles[video.key],
  })),
]

export async function GET() {
  const entries = locales
    .flatMap((locale) => {
      const pageUrl = absoluteUrl(locale)
      return ALL_VIDEOS.map(
        (video) => `  <url>
    <loc>${pageUrl}</loc>
    <video:video>
      <video:thumbnail_loc>${youtubeThumbnailUrl(video.id)}</video:thumbnail_loc>
      <video:title>${video.title}</video:title>
      <video:description>Cloud-based tourism ERP platform overview and module demos.</video:description>
      <video:content_loc>${youtubeWatchUrl(video.id)}</video:content_loc>
      <video:player_loc>${pageUrl}#hero</video:player_loc>
      <video:family_friendly>yes</video:family_friendly>
      <video:requires_subscription>no</video:requires_subscription>
      <video:live>no</video:live>
    </video:video>
  </url>`
      )
    })
    .join("\n")

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">
${entries}
</urlset>`

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=86400, s-maxage=86400",
    },
  })
}
