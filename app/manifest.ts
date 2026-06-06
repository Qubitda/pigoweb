import type { MetadataRoute } from "next"
import { defaultLocale } from "@/i18n/config"

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Pigomass — Tourism ERP & Travel Software",
    short_name: "Pigomass",
    description:
      "Cloud-based tourism ERP for tour operators and travel agencies.",
    start_url: `/${defaultLocale}`,
    display: "standalone",
    background_color: "#0a0a0a",
    theme_color: "#0a0a0a",
    lang: defaultLocale,
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  }
}
