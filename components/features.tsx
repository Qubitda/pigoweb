import { getTranslations } from "next-intl/server"
import { 
  Plane, 
  Users, 
  CalendarDays, 
  FileText, 
  CreditCard, 
  BarChart3
} from "lucide-react"

const featureIcons = {
  reservation: CalendarDays,
  operations: Plane,
  crm: Users,
  quotation: FileText,
  finance: CreditCard,
  reporting: BarChart3
}

export async function Features() {
  const t = await getTranslations("features")
  
  const featureKeys = ['reservation', 'operations', 'crm', 'quotation', 'finance', 'reporting'] as const

  return (
    <section id="features" className="relative py-16 sm:py-20 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-accent">{t('title')}</p>
          <h2 className="mt-2 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            {t('subtitle')}
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            {t('description')}
          </p>
        </div>

        <div className="mx-auto mt-10 grid max-w-5xl gap-4 sm:mt-14 sm:gap-6 md:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {featureKeys.map((key) => {
            const Icon = featureIcons[key]
            return (
              <div
                key={key}
                className="group relative rounded-2xl border border-border bg-card/50 p-5 transition-all hover:border-accent/50 hover:bg-card sm:p-8"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10">
                  <Icon className="h-6 w-6 text-accent" />
                </div>
                <h3 className="mt-6 text-xl font-semibold text-foreground">
                  {t(`modules.${key}.title`)}
                </h3>
                <p className="mt-3 text-muted-foreground leading-relaxed">
                  {t(`modules.${key}.description`)}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
