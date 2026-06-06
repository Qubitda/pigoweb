import { getLocale, getTranslations } from "next-intl/server"
import type { Metadata } from "next"
import { Link } from "@/i18n/navigation"
import type { Locale } from "@/i18n/config"
import { buildNotFoundMetadata } from "@/lib/seo"

export async function generateMetadata(): Promise<Metadata> {
  const locale = (await getLocale()) as Locale
  const t = await getTranslations({ locale, namespace: "notFound" })

  return buildNotFoundMetadata(locale, t("title"), t("description"))
}

export default async function LocaleNotFound() {
  const t = await getTranslations("notFound")

  return (
    <main id="main-content" className="flex min-h-screen items-center justify-center bg-background px-6">
      <div className="mx-auto max-w-md text-center">
        <p className="text-sm font-semibold uppercase tracking-wider text-accent">404</p>
        <h1 className="mt-2 text-3xl font-bold text-foreground">{t("title")}</h1>
        <p className="mt-4 text-muted-foreground">{t("description")}</p>
        <Link
          href="/"
          className="mt-8 inline-flex rounded-lg bg-accent px-6 py-3 text-sm font-medium text-white hover:bg-accent/90"
        >
          {t("backHome")}
        </Link>
      </div>
    </main>
  )
}
