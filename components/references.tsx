"use client"

import Image from "next/image"
import { useTranslations } from "next-intl"
import { cn } from "@/lib/utils"

type Partner = {
  key: string
  name: string
  logo: string
  logoWidth: number
  logoHeight: number
  /** Beyaz logo dosyaları — grayscale uygulanmaz */
  whiteLogo?: boolean
  url?: string
}

const partners: Partner[] = [
  {
    key: "dorak",
    name: "Dorak Holding",
    logo: "/references/dorak-holding.png",
    logoWidth: 180,
    logoHeight: 58,
    url: "https://dorakholding.com.tr/",
  },
  {
    key: "his",
    name: "H.I.S Global",
    logo: "/references/his-white.png",
    logoWidth: 750,
    logoHeight: 261,
    whiteLogo: true,
    url: "https://www.hisglobal.com.tr/tr",
  },
  {
    key: "karavan",
    name: "Karavan Travel",
    logo: "/references/karavan.svg",
    logoWidth: 160,
    logoHeight: 40,
    url: "https://www.karavantravel.com/",
  },
  {
    key: "marengo",
    name: "Marengo",
    logo: "/references/marengo.png",
    logoWidth: 350,
    logoHeight: 98,
    url: "https://marengotrvl.com/",
  },
  {
    key: "touchDmc",
    name: "Touch DMC",
    logo: "/references/touch-dmc.png",
    logoWidth: 268,
    logoHeight: 108,
    url: "https://www.touchdmc.com/",
  },
  {
    key: "bacchus",
    name: "Bacchus Events",
    logo: "/references/bacchus-events.svg",
    logoWidth: 219,
    logoHeight: 68,
  },
]

/** Açık renkli logolar — gümüş mono ton */
const partnerLogoClass =
  "max-h-9 w-auto max-w-[148px] object-contain object-center sm:max-h-10 sm:max-w-[160px] opacity-75 mix-blend-lighten grayscale brightness-110 transition-all duration-300 group-hover:opacity-100 group-hover:brightness-125 group-hover:drop-shadow-[0_0_12px_rgba(91,196,233,0.18)]"

/** Beyaz logo dosyaları — doğrudan mix-blend-lighten, grayscale yok */
const partnerLogoWhiteClass =
  "max-h-9 w-auto max-w-[148px] object-contain object-center sm:max-h-10 sm:max-w-[160px] opacity-90 mix-blend-lighten transition-all duration-300 group-hover:opacity-100 group-hover:drop-shadow-[0_0_12px_rgba(91,196,233,0.18)]"

function partnerLogoClassName(partner: Partner) {
  if (partner.whiteLogo) return partnerLogoWhiteClass
  return partnerLogoClass
}

export function References() {
  const t = useTranslations("references")

  return (
    <section id="references" className="relative border-y border-border/60 bg-muted/30 py-16 sm:py-20 lg:py-32">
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

        <div className="mx-auto mt-10 grid max-w-5xl grid-cols-2 gap-3 sm:mt-14 sm:grid-cols-3 sm:gap-6 lg:mt-16">
          {partners.map((partner) => {
            const className = cn(
              "group flex h-20 items-center justify-center rounded-2xl border border-border bg-card/80 px-3 transition-all sm:h-28 sm:px-6",
              partner.url && "hover:border-accent/40 hover:bg-card hover:shadow-sm"
            )

            const content = (
              <Image
                src={partner.logo}
                alt={t("logoAlt", { name: partner.name })}
                width={partner.logoWidth}
                height={partner.logoHeight}
                className={partnerLogoClassName(partner)}
                sizes="(max-width: 640px) 130px, 160px"
                unoptimized
              />
            )

            if (partner.url) {
              return (
                <a
                  key={partner.key}
                  href={partner.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={className}
                  title={partner.name}
                >
                  {content}
                </a>
              )
            }

            return (
              <div key={partner.key} className={className} title={partner.name}>
                {content}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
