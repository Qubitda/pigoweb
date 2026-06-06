import { getTranslations } from "next-intl/server"
import { Link } from "@/i18n/navigation"
import { 
  Building2, 
  MapPin, 
  Briefcase, 
  GraduationCap, 
  HeartPulse,
  Trophy,
  ArrowRight
} from "lucide-react"
import { solutionCardHref } from "@/lib/solutions-links"

const solutionIcons = {
  inbound: Building2,
  dmc: MapPin,
  mice: Briefcase,
  education: GraduationCap,
  sports: Trophy,
  health: HeartPulse
}

export async function Solutions() {
  const t = await getTranslations("solutions")
  
  const solutionKeys = ['inbound', 'dmc', 'mice', 'education', 'sports', 'health'] as const

  return (
    <section id="solutions" className="relative bg-secondary/30 py-16 sm:py-20 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 sm:gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-accent">{t('title')}</p>
            <h2 className="mt-2 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              {t('subtitle')}
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              {t('description')}
            </p>
            
            <div className="mt-8 flex flex-col gap-4">
              {(t.raw("highlights") as string[]).map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <div className="h-2 w-2 rounded-full bg-accent" />
                  <span className="text-foreground">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {solutionKeys.map((key) => {
              const Icon = solutionIcons[key]
              const href = solutionCardHref(key)

              return (
                <div
                  key={key}
                  className="group rounded-xl border border-border bg-card p-5 transition-all hover:border-accent/50 sm:p-6"
                >
                  <Icon className="h-8 w-8 text-accent" />
                  <h3 className="mt-4 font-semibold text-foreground">{t(`items.${key}.title`)}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{t(`items.${key}.description`)}</p>
                  <Link
                    href={href}
                    className="mt-4 inline-flex min-h-11 items-center py-1 text-sm text-accent hover:underline"
                  >
                    {t("learnMore")}
                    <ArrowRight className="ms-1 h-3 w-3 rtl:rotate-180" />
                  </Link>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
