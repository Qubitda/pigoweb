"use client"

import Image from "next/image"
import { useState } from "react"
import { useTranslations } from "next-intl"
import { Play } from "lucide-react"
import { YoutubeModal } from "@/components/youtube-modal"
import {
  productYoutubeVideos,
  socialLinks,
  youtubeThumbnailUrl,
  type ProductVideoKey,
} from "@/lib/videos"

export function ProductVideos() {
  const t = useTranslations("videos")
  const [activeVideo, setActiveVideo] = useState<{
    id: string
    title: string
  } | null>(null)

  return (
    <>
      <section id="videos" className="relative scroll-mt-20 bg-secondary/20 py-16 sm:py-20 lg:scroll-mt-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-accent">
              {t("badge")}
            </p>
            <h2 className="mt-2 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              {t("title")}
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              {t("description")}
            </p>
          </div>

          <div className="mx-auto mt-10 grid max-w-5xl gap-4 sm:mt-14 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
            {productYoutubeVideos.map((video) => {
              const title = t(`items.${video.key as ProductVideoKey}`)

              return (
                <button
                  key={video.id}
                  type="button"
                  onClick={() => setActiveVideo({ id: video.id, title })}
                  aria-label={`${title} — ${t("watchOnYoutube")}`}
                  className="group overflow-hidden rounded-xl border border-border bg-card/50 text-start transition-all hover:border-accent/50"
                >
                  <div className="relative aspect-video overflow-hidden bg-black">
                    <Image
                      src={youtubeThumbnailUrl(video.id)}
                      alt=""
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      unoptimized
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <span className="absolute inset-0 flex items-center justify-center bg-black/30 transition-colors group-hover:bg-black/20">
                      <span className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full bg-accent text-white shadow-lg">
                        <Play className="h-5 w-5 fill-current" aria-hidden />
                      </span>
                    </span>
                  </div>
                  <div className="p-4 sm:p-5">
                    <h3 className="text-sm font-semibold text-foreground sm:text-base">
                      {title}
                    </h3>
                    <p className="mt-2 text-xs text-muted-foreground sm:text-sm">
                      {t("watchOnYoutube")}
                    </p>
                  </div>
                </button>
              )
            })}
          </div>

          <p className="mx-auto mt-8 max-w-2xl text-center text-sm text-muted-foreground">
            <a
              href={socialLinks.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:underline"
            >
              {t("channelCta")}
            </a>
          </p>
        </div>
      </section>

      <YoutubeModal
        videoId={activeVideo?.id ?? ""}
        title={activeVideo?.title ?? ""}
        open={Boolean(activeVideo)}
        onClose={() => setActiveVideo(null)}
      />
    </>
  )
}
