import { getTranslations } from "next-intl/server"
import { Link } from "@/i18n/navigation"
import { Header } from "@/components/header"
import { SiteBrand } from "@/components/site-brand"
import { Footer } from "@/components/footer"
import { StructuredData } from "@/components/structured-data"
import { SkipLink } from "@/components/skip-link"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import type { SeoPageSlug } from "@/lib/seo-pages"
import { SEO_PAGE_KEYS } from "@/lib/seo-pages"

type SeoLandingPageProps = {
  locale: string
  slug: SeoPageSlug
}

type Section = {
  title: string
  body: string
}

export async function SeoLandingPage({ locale, slug }: SeoLandingPageProps) {
  const pageKey = SEO_PAGE_KEYS[slug]
  const t = await getTranslations({ locale, namespace: `seoPages.${pageKey}` })
  const tCommon = await getTranslations({ locale, namespace: "common.a11y" })
  const sections = t.raw("sections") as Section[]
  const related = t.raw("related") as { label: string; slug: SeoPageSlug }[]

  return (
    <>
      <StructuredData locale={locale} pageSlug={slug} />
      <SkipLink />
      <main id="main-content" className="min-h-screen bg-background">
        <Header
          desktopBrand={<SiteBrand />}
          mobileBrand={<SiteBrand />}
        />

        <article className="mx-auto max-w-3xl px-4 pb-20 pt-24 sm:px-6 sm:pb-24 sm:pt-28 lg:px-8 lg:pt-32">
          <nav aria-label={tCommon("breadcrumb")} className="mb-8 text-sm text-muted-foreground">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="hover:text-foreground">
                  {t("breadcrumbHome")}
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/#solutions" className="hover:text-foreground">
                  {t("breadcrumbSolutions")}
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-foreground">{t("breadcrumb")}</li>
            </ol>
          </nav>

          <header>
            <p className="text-sm font-semibold uppercase tracking-wider text-accent">
              {t("eyebrow")}
            </p>
            <h1 className="mt-3 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              {t("h1")}
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              {t("intro")}
            </p>
          </header>

          <div className="mt-12 space-y-10">
            {sections.map((section) => (
              <section key={section.title}>
                <h2 className="text-xl font-bold text-foreground sm:text-2xl">{section.title}</h2>
                <p className="mt-4 leading-relaxed text-muted-foreground">{section.body}</p>
              </section>
            ))}
          </div>

          <div className="mt-12 rounded-2xl border border-accent/30 bg-accent/5 p-5 text-center sm:mt-16 sm:p-8 rtl:text-start">
            <h2 className="text-lg font-bold text-foreground sm:text-xl">{t("cta.title")}</h2>
            <p className="mt-3 text-sm text-muted-foreground sm:text-base">{t("cta.description")}</p>
            <Link
              href="/#contact"
              className={cn(buttonVariants({ size: "lg" }), "mt-6 inline-flex min-h-11 px-6 py-3")}
            >
              {t("cta.button")}
            </Link>
          </div>

          {related.length > 0 && (
            <aside className="mt-16 border-t border-border pt-10">
              <h2 className="text-lg font-semibold text-foreground">{t("relatedTitle")}</h2>
              <ul className="mt-4 space-y-2">
                {related.map((item) => (
                  <li key={item.slug}>
                    <Link
                      href={`/solutions/${item.slug}`}
                      className="text-accent hover:underline"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </aside>
          )}
        </article>

        <Footer />
      </main>
    </>
  )
}
