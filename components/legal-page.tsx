import { getTranslations } from "next-intl/server"
import { Link } from "@/i18n/navigation"
import { Header } from "@/components/header"
import { SiteBrand } from "@/components/site-brand"
import { Footer } from "@/components/footer"
import { StructuredData } from "@/components/structured-data"
import { SkipLink } from "@/components/skip-link"
import type { LegalPageSlug } from "@/lib/legal-pages"

type Section = {
  title: string
  body: string
}

type LegalPageProps = {
  locale: string
  slug: LegalPageSlug
}

export async function LegalPage({ locale, slug }: LegalPageProps) {
  const t = await getTranslations({ locale, namespace: `legalPages.${slug}` })
  const tCommon = await getTranslations({ locale, namespace: "common.a11y" })
  const sections = t.raw("sections") as Section[]

  return (
    <>
      <StructuredData locale={locale} legalSlug={slug} />
      <SkipLink />
      <main id="main-content" className="min-h-screen bg-background">
      <Header desktopBrand={<SiteBrand />} mobileBrand={<SiteBrand />} />

      <article className="mx-auto max-w-3xl px-4 pb-20 pt-24 sm:px-6 sm:pb-24 sm:pt-28 lg:px-8 lg:pt-32">
        <nav aria-label={tCommon("breadcrumb")} className="mb-8 text-sm text-muted-foreground">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href="/" className="hover:text-foreground">
                {t("breadcrumbHome")}
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-foreground">{t("breadcrumb")}</li>
          </ol>
        </nav>

        <header>
          <h1 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            {t("title")}
          </h1>
          <p className="mt-4 text-sm text-muted-foreground">
            {t("lastUpdated")}: {t("lastUpdatedDate")}
          </p>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">{t("intro")}</p>
        </header>

        <div className="prose prose-invert mt-12 max-w-none space-y-10">
          {sections.map((section) => (
            <section key={section.title}>
              <h2 className="text-xl font-bold text-foreground sm:text-2xl">{section.title}</h2>
              <p className="mt-4 leading-relaxed text-muted-foreground">{section.body}</p>
            </section>
          ))}
        </div>
      </article>

      <Footer />
    </main>
    </>
  )
}
