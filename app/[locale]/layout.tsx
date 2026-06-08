import { NextIntlClientProvider } from 'next-intl'
import { getMessages, setRequestLocale } from 'next-intl/server'
import { notFound } from 'next/navigation'
import { routing } from '@/i18n/routing'
import type { Locale } from '@/i18n/config'
import { CookieConsent } from '@/components/cookie-consent'
import { ConsentAwareAnalytics } from '@/components/consent-aware-analytics'
import { LocaleDocumentSync } from '@/components/locale-document-sync'
import { WhatsAppFloat } from '@/components/whatsapp-float'

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}

type Props = {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params

  if (!routing.locales.includes(locale as Locale)) {
    notFound()
  }

  setRequestLocale(locale)
  const messages = await getMessages()

  return (
    <NextIntlClientProvider key={locale} locale={locale} messages={messages}>
      <LocaleDocumentSync />
      {children}
      <WhatsAppFloat />
      <CookieConsent />
      <ConsentAwareAnalytics />
    </NextIntlClientProvider>
  )
}
