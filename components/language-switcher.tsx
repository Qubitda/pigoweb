"use client"

import { useCallback, useEffect, useRef, useState, useTransition } from "react"
import { useLocale, useTranslations } from "next-intl"
import { Check, ChevronDown, Globe, Loader2 } from "lucide-react"
import { usePathname, useRouter } from "@/i18n/navigation"
import {
  locales,
  localeCodes,
  localeFlags,
  localeNames,
  type Locale,
} from "@/i18n/config"
import { cn } from "@/lib/utils"

type LanguageSwitcherProps = {
  variant?: "dropdown" | "compact" | "pills" | "footer"
  onMenuClose?: () => void
}

export function LanguageSwitcher({
  variant = "dropdown",
  onMenuClose,
}: LanguageSwitcherProps) {
  const t = useTranslations("language")
  const locale = useLocale() as Locale
  const router = useRouter()
  const pathname = usePathname()
  const [isPending, startTransition] = useTransition()

  const switchLocale = useCallback(
    (nextLocale: Locale) => {
      if (nextLocale === locale || isPending) return

      onMenuClose?.()

      const hash =
        typeof window !== "undefined" ? window.location.hash : ""

      startTransition(() => {
        router.replace(`${pathname}${hash}`, { locale: nextLocale })
      })
    },
    [isPending, locale, onMenuClose, pathname, router]
  )

  if (variant === "pills") {
    return (
      <div
        className="grid grid-cols-2 gap-2 sm:grid-cols-3"
        role="list"
        aria-label={t("select")}
      >
        {locales.map((code) => (
          <LocaleButton
            key={code}
            code={code}
            active={locale === code}
            disabled={isPending}
            pending={isPending && locale !== code}
            onSelect={switchLocale}
          />
        ))}
      </div>
    )
  }

  if (variant === "footer") {
    return (
      <ul className="flex flex-wrap gap-x-4 gap-y-2" aria-label={t("select")}>
        {locales.map((code) => {
          const isActive = locale === code

          return (
            <li key={code}>
              <button
                type="button"
                disabled={isPending}
                onClick={() => switchLocale(code)}
                aria-current={isActive ? "true" : undefined}
                className={cn(
                  "inline-flex min-h-9 items-center gap-1.5 text-sm transition-colors",
                  isActive
                    ? "font-semibold text-accent"
                    : "text-muted-foreground hover:text-foreground",
                  isPending && !isActive && "opacity-60"
                )}
              >
                <span aria-hidden>{localeFlags[code]}</span>
                {localeNames[code]}
              </button>
            </li>
          )
        })}
      </ul>
    )
  }

  return (
    <LanguageDropdown
      locale={locale}
      isPending={isPending}
      compact={variant === "compact"}
      onSelect={switchLocale}
    />
  )
}

type LocaleButtonProps = {
  code: Locale
  active: boolean
  disabled: boolean
  pending: boolean
  onSelect: (code: Locale) => void
}

function LocaleButton({
  code,
  active,
  disabled,
  pending,
  onSelect,
}: LocaleButtonProps) {
  const t = useTranslations("language")

  return (
    <button
      type="button"
      role="listitem"
      disabled={disabled}
      aria-current={active ? "true" : undefined}
      aria-label={t("switchTo", { language: localeNames[code] })}
      onClick={() => onSelect(code)}
      className={cn(
        "flex min-h-11 items-center justify-center gap-2 rounded-full border px-3 py-2.5 text-sm transition-colors",
        active
          ? "border-accent bg-accent text-white"
          : "border-border text-muted-foreground hover:border-foreground/50 hover:text-foreground",
        disabled && !active && "opacity-60"
      )}
    >
      <span aria-hidden>{localeFlags[code]}</span>
      <span className="truncate">{localeNames[code]}</span>
      {pending && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
    </button>
  )
}

function LanguageDropdown({
  locale,
  isPending,
  compact,
  onSelect,
}: {
  locale: Locale
  isPending: boolean
  compact: boolean
  onSelect: (locale: Locale) => void
}) {
  const t = useTranslations("language")
  const [open, setOpen] = useState(false)
  const [focusIndex, setFocusIndex] = useState(-1)
  const containerRef = useRef<HTMLDivElement>(null)
  const optionRefs = useRef<(HTMLButtonElement | null)[]>([])

  const close = useCallback(() => {
    setOpen(false)
    setFocusIndex(-1)
  }, [])

  useEffect(() => {
    if (!open) return

    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        close()
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [close, open])

  useEffect(() => {
    if (!open) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault()
        close()
        return
      }

      if (event.key === "ArrowDown") {
        event.preventDefault()
        setFocusIndex((index) => {
          const next = index < locales.length - 1 ? index + 1 : 0
          optionRefs.current[next]?.focus()
          return next
        })
        return
      }

      if (event.key === "ArrowUp") {
        event.preventDefault()
        setFocusIndex((index) => {
          const next = index > 0 ? index - 1 : locales.length - 1
          optionRefs.current[next]?.focus()
          return next
        })
        return
      }

      if (event.key === "Home") {
        event.preventDefault()
        setFocusIndex(0)
        optionRefs.current[0]?.focus()
        return
      }

      if (event.key === "End") {
        event.preventDefault()
        const last = locales.length - 1
        setFocusIndex(last)
        optionRefs.current[last]?.focus()
      }
    }

    document.addEventListener("keydown", handleKeyDown)
    return () => document.removeEventListener("keydown", handleKeyDown)
  }, [close, open])

  const activeIndex = locales.indexOf(locale)

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        disabled={isPending}
        onClick={() => {
          setOpen((value) => {
            const next = !value
            if (next) {
              const start = activeIndex >= 0 ? activeIndex : 0
              setFocusIndex(start)
              requestAnimationFrame(() => optionRefs.current[start]?.focus())
            }
            return next
          })
        }}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-label={t("select")}
        title={t("current", { language: localeNames[locale] })}
        className={cn(
          "flex min-h-11 items-center rounded-md text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground",
          compact ? "min-w-11 justify-center px-2" : "gap-2 px-3 py-2.5",
          isPending && "opacity-70"
        )}
      >
        {isPending ? (
          <Loader2 className="h-4 w-4 shrink-0 animate-spin" aria-hidden />
        ) : compact ? (
          <>
            <span className="text-base leading-none" aria-hidden>
              {localeFlags[locale]}
            </span>
            <span className="sr-only">{localeNames[locale]}</span>
          </>
        ) : (
          <>
            <Globe className="h-4 w-4 shrink-0" aria-hidden />
            <span className="max-w-[7rem] truncate">{localeNames[locale]}</span>
            <ChevronDown
              className={cn(
                "h-3 w-3 shrink-0 transition-transform",
                open && "rotate-180"
              )}
              aria-hidden
            />
          </>
        )}
      </button>

      {open && (
        <div
          role="listbox"
          aria-label={t("select")}
          aria-activedescendant={
            focusIndex >= 0 ? `locale-option-${locales[focusIndex]}` : undefined
          }
          className="absolute top-full end-0 z-50 mt-2 w-56 rounded-lg border border-border bg-card py-1 shadow-lg"
        >
          {locales.map((code, index) => (
            <div key={code} id={`locale-option-${code}`}>
              <button
                ref={(element) => {
                  optionRefs.current[index] = element
                }}
                type="button"
                role="option"
                aria-selected={locale === code}
                disabled={isPending}
                onClick={() => {
                  close()
                  onSelect(code)
                }}
                className={cn(
                  "flex w-full min-h-11 items-center gap-3 px-3 py-2.5 text-sm transition-colors outline-none focus-visible:bg-secondary",
                  locale === code
                    ? "bg-accent/10 text-foreground"
                    : "text-muted-foreground hover:bg-secondary hover:text-foreground",
                  isPending && locale !== code && "opacity-60"
                )}
              >
                <span className="text-base leading-none" aria-hidden>
                  {localeFlags[code]}
                </span>
                <span className="flex-1 text-start font-medium">
                  {localeNames[code]}
                </span>
                <span className="text-xs uppercase tracking-wide text-muted-foreground">
                  {localeCodes[code]}
                </span>
                {locale === code && (
                  <Check className="h-4 w-4 shrink-0 text-accent" aria-hidden />
                )}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
