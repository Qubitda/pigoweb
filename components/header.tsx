"use client"

import { useEffect, useRef, useState, type ReactNode } from "react"
import { useFocusTrap } from "@/lib/use-focus-trap"
import { useTranslations } from "next-intl"
import { Menu, X } from "lucide-react"
import { Link } from "@/i18n/navigation"
import { buttonVariants } from "@/components/ui/button"
import { LanguageSwitcher } from "@/components/language-switcher"
import { cn } from "@/lib/utils"

const ERP_LOGIN_URL = "https://erp.pigomass.com"

type HeaderProps = {
  desktopBrand: ReactNode
  mobileBrand: ReactNode
}

export function Header({ desktopBrand, mobileBrand }: HeaderProps) {
  const t = useTranslations("header")
  const tLanguage = useTranslations("language")
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const mobileMenuRef = useRef<HTMLDivElement>(null)

  useFocusTrap(mobileMenuRef, mobileMenuOpen, () => setMobileMenuOpen(false))

  const navigation = [
    { name: t("ecosystem"), href: "/#ecosystem" },
    { name: t("references"), href: "/#references" },
    { name: t("features"), href: "/#features" },
    { name: t("videos"), href: "/#videos" },
    { name: t("solutions"), href: "/#solutions" },
    { name: t("faq"), href: "/#faq" },
    { name: t("contact"), href: "/#contact" },
  ] as const

  useEffect(() => {
    if (!mobileMenuOpen) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileMenuOpen(false)
    }

    document.addEventListener("keydown", onKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener("keydown", onKeyDown)
    }
  }, [mobileMenuOpen])

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border/60 bg-background/95 backdrop-blur-md supports-[padding:max(0px)]:pt-[env(safe-area-inset-top)]">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:h-[4.25rem] lg:px-8">
        <div className="flex min-w-0 shrink-0 lg:flex-1">{desktopBrand}</div>

        <div className="flex items-center gap-1 lg:hidden">
          <LanguageSwitcher variant="compact" />
          <button
            type="button"
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-md text-foreground"
            onClick={() => setMobileMenuOpen(true)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu"
          >
            <span className="sr-only">{t("a11y.openMenu")}</span>
            <Menu className="h-6 w-6" aria-hidden="true" />
          </button>
        </div>

        <div className="hidden lg:flex lg:gap-x-8 xl:gap-x-10">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.name}
            </Link>
          ))}
        </div>

        <div className="hidden lg:flex lg:flex-1 lg:items-center lg:justify-end lg:gap-x-4">
          <LanguageSwitcher />

          <a
            href={ERP_LOGIN_URL}
            className={cn(
              buttonVariants({ variant: "ghost" }),
              "text-muted-foreground hover:text-foreground"
            )}
          >
            {t("login")}
          </a>
        </div>
      </nav>

      {mobileMenuOpen && (
        <div className="lg:hidden" id="mobile-menu">
          <div
            className="fixed inset-0 z-[100] bg-background/95 backdrop-blur-sm"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />
          <div
            ref={mobileMenuRef}
            role="dialog"
            aria-modal="true"
            aria-label={t("a11y.mobileMenu")}
            className="fixed inset-y-0 end-0 z-[100] w-full max-w-sm overflow-y-auto bg-background px-4 py-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:px-6"
          >
            <div className="flex items-center justify-between gap-4">
              <div className="min-w-0">{mobileBrand}</div>
              <button
                type="button"
                className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-md text-foreground"
                onClick={() => setMobileMenuOpen(false)}
              >
                <span className="sr-only">{t("a11y.closeMenu")}</span>
                <X className="h-6 w-6" aria-hidden="true" />
              </button>
            </div>
            <div className="mt-6 flow-root">
              <div className="-my-6 divide-y divide-border">
                <div className="space-y-1 py-6">
                  {navigation.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="flex min-h-11 items-center rounded-lg px-3 text-base font-semibold text-foreground hover:bg-secondary"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>

                <div className="py-6">
                  <p className="mb-3 text-xs uppercase tracking-wider text-muted-foreground">
                    {tLanguage("label")}
                  </p>
                  <LanguageSwitcher
                    variant="pills"
                    onMenuClose={() => setMobileMenuOpen(false)}
                  />
                </div>

                <div className="py-6">
                  <a
                    href={ERP_LOGIN_URL}
                    className={cn(
                      buttonVariants({ variant: "ghost" }),
                      "flex min-h-11 w-full items-center justify-center text-muted-foreground hover:text-foreground"
                    )}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {t("login")}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
