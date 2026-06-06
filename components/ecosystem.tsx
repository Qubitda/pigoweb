import Image from "next/image"
import { getTranslations } from "next-intl/server"
import { Link } from "@/i18n/navigation"
import { Check, Plane, Smartphone } from "lucide-react"
import { buttonVariants } from "@/components/ui/button"
import { brandAssets } from "@/components/logo"
import { cn } from "@/lib/utils"

const productKeys = ["smartGuide", "pigomass", "flightBackOffice"] as const

type ProductKey = (typeof productKeys)[number]

export async function Ecosystem() {
  const t = await getTranslations("ecosystem")
  const tMeta = await getTranslations("meta")

  const productLogos: Partial<
    Record<ProductKey, { src: string; width: number; height: number; alt: string }>
  > = {
    pigomass: {
      src: brandAssets.cloud,
      width: 890,
      height: 825,
      alt: tMeta("logoAlt"),
    },
  }
  const benefits = t.raw("why.benefits") as string[]

  return (
    <section id="ecosystem" className="relative py-16 sm:py-20 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-accent">
            {t("badge")}
          </p>
          <h2 className="mt-2 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            {t("title")}
            <span className="block text-accent">{t("titleHighlight")}</span>
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            {t("description")}
          </p>
        </div>

        <div className="mx-auto mt-10 grid max-w-5xl gap-6 sm:mt-14 sm:gap-8 md:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {productKeys.map((key) => {
            const isHub = key === "pigomass"
            const logo = productLogos[key]
            const modules = t.raw(`products.${key}.modules`) as string[]

            return (
              <div
                key={key}
                className={cn(
                  "relative flex flex-col rounded-2xl border p-5 transition-all sm:p-8",
                  isHub
                    ? "border-accent bg-accent/5 lg:scale-105"
                    : "border-border bg-card/50 hover:border-accent/50"
                )}
              >
                {isHub && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="inline-flex items-center rounded-full bg-accent px-4 py-1 text-sm font-medium text-white">
                      {t("diagram.pigomassSubtitle")}
                    </span>
                  </div>
                )}

                {logo ? (
                  <Image
                    src={logo.src}
                    alt={logo.alt}
                    width={logo.width}
                    height={logo.height}
                    className={cn(
                      "object-contain [mix-blend-mode:lighten]",
                      key === "pigomass" ? "h-12 w-12" : "h-10 w-auto max-w-[160px]"
                    )}
                    unoptimized
                  />
                ) : key === "smartGuide" ? (
                  <Smartphone className="h-8 w-8 text-accent" />
                ) : (
                  <Plane className="h-8 w-8 text-accent" />
                )}

                <h3 className="mt-4 text-xl font-semibold text-foreground">
                  {isHub ? (
                    <Link
                      href="/solutions/tourism-erp"
                      className="transition-colors hover:text-accent"
                    >
                      {t(`products.${key}.name`)}
                    </Link>
                  ) : (
                    t(`products.${key}.name`)
                  )}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {t(`products.${key}.tagline`)}
                </p>

                <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
                  {t(`products.${key}.description`)}
                </p>

                <ul className="mt-8 flex-1 space-y-3">
                  {modules.map((module) => (
                    <li key={module} className="flex items-start gap-3">
                      <Check className="h-5 w-5 shrink-0 text-accent" />
                      <span className="text-sm text-muted-foreground">
                        {module}
                      </span>
                    </li>
                  ))}
                </ul>

                <p className="mt-6 text-xs text-muted-foreground">
                  <span className="font-medium text-foreground">
                    {t(`products.${key}.bestFor`)}
                  </span>{" "}
                  {t(`products.${key}.audience`)}
                </p>

                <a
                  href="#contact"
                  className={cn(
                    buttonVariants({ size: "lg" }),
                    "mt-6 min-h-11 w-full py-3",
                    isHub
                      ? "bg-accent text-white hover:bg-accent/90"
                      : "bg-foreground text-background hover:bg-foreground/90"
                  )}
                >
                  {t(`products.${key}.cta`)}
                </a>
              </div>
            )
          })}
        </div>

        <p className="mx-auto mt-12 max-w-2xl text-center text-sm font-medium text-muted-foreground">
          {t("diagram.database")} · {t("diagram.financial")} ·{" "}
          <span className="text-accent">{t("diagram.platform")}</span>
        </p>

        <div className="mx-auto mt-20 max-w-3xl text-center">
          <h3 className="text-2xl font-bold text-foreground sm:text-3xl">
            {t("why.title")}
          </h3>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            {t("why.problem")}
          </p>
          <p className="mt-4 text-lg leading-relaxed text-foreground">
            {t("why.solution")}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
            {benefits.map((benefit) => (
              <span
                key={benefit}
                className="inline-flex items-center gap-2 text-sm font-medium text-foreground"
              >
                <Check className="h-4 w-4 text-accent" />
                {benefit}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
