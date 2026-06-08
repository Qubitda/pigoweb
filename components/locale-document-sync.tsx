"use client"

import { useInsertionEffect, useLayoutEffect } from "react"
import { useLocale } from "next-intl"
import { applyLocaleDocumentAttributes } from "@/lib/fonts"
import { type Locale } from "@/i18n/config"

/**
 * Root layout html attributes are set on the server, but client-side locale
 * switches only re-render [locale] routes. Sync dir/lang/font before paint.
 */
export function LocaleDocumentSync() {
  const locale = useLocale() as Locale

  // Apply before paint on client navigations (root layout html is server-rendered once).
  useInsertionEffect(() => {
    applyLocaleDocumentAttributes(locale)
  }, [locale])

  useLayoutEffect(() => {
    applyLocaleDocumentAttributes(locale)
  }, [locale])

  return null
}
