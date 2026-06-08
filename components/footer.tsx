"use client"

import { useTranslations } from "next-intl"
import { Link } from "@/i18n/navigation"
import { Logo } from "@/components/logo"
import { FooterLanguageSwitcher } from "@/components/footer-language-switcher"
import { socialLinks } from "@/lib/videos"

export function Footer() {
  const t = useTranslations("footer")
  const tMeta = useTranslations("meta")
  const tLanguage = useTranslations("language")

  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-16">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2">
            <Link href="/" className="inline-flex items-center" aria-label="Pigomass">
              <Logo variant="stacked" size="footer" alt={tMeta("logoAlt")} />
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              {t("description")}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <a
                href={socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center rounded-lg border border-border px-3 text-sm text-muted-foreground transition-colors hover:border-accent/50 hover:text-accent"
              >
                {t("social.linkedin")}
              </a>
              <a
                href={socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center rounded-lg border border-border px-3 text-sm text-muted-foreground transition-colors hover:border-accent/50 hover:text-accent"
              >
                {t("social.instagram")}
              </a>
              <a
                href={socialLinks.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center rounded-lg border border-border px-3 text-sm text-muted-foreground transition-colors hover:border-accent/50 hover:text-accent"
              >
                {t("social.youtube")}
              </a>
            </div>
            <p className="mt-6 text-sm text-muted-foreground" suppressHydrationWarning>
              &copy; {new Date().getFullYear()} Pigomass. {t("copyright")}
            </p>
            <div className="mt-8">
              <h3 className="text-sm font-semibold text-foreground">
                {tLanguage("label")}
              </h3>
              <div className="mt-3">
                <FooterLanguageSwitcher />
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-foreground">{t("product.title")}</h3>
            <ul className="mt-4 space-y-3">
              <li>
                <Link href="/#features" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                  {t("product.features")}
                </Link>
              </li>
              <li>
                <Link href="/solutions/tourism-erp" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                  {t("product.tourismErp")}
                </Link>
              </li>
              <li>
                <Link href="/solutions/tour-operator-software" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                  {t("product.tourOperator")}
                </Link>
              </li>
              <li>
                <Link href="/solutions/dmc-software" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                  {t("product.dmcSoftware")}
                </Link>
              </li>
              <li>
                <Link href="/solutions/travel-agency-software" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                  {t("product.travelAgency")}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-foreground">{t("resources.title")}</h3>
            <ul className="mt-4 space-y-3">
              <li>
                <Link href="/#ecosystem" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                  {t("resources.ecosystem")}
                </Link>
              </li>
              <li>
                <Link href="/#references" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                  {t("resources.references")}
                </Link>
              </li>
              <li>
                <Link href="/#videos" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                  {t("resources.videos")}
                </Link>
              </li>
              <li>
                <Link href="/#solutions" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                  {t("resources.solutions")}
                </Link>
              </li>
              <li>
                <Link href="/#faq" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                  {t("resources.faq")}
                </Link>
              </li>
              <li>
                <Link href="/#contact" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                  {t("company.contact")}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 sm:mt-12 sm:flex-row">
          <p className="text-center text-sm text-muted-foreground sm:text-start">{t("tagline")}</p>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 sm:justify-end rtl:sm:justify-start">
            <Link href="/legal/privacy" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
              {t("legal.privacy")}
            </Link>
            <Link href="/legal/terms" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
              {t("legal.terms")}
            </Link>
            <Link href="/legal/cookies" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
              {t("legal.cookies")}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
