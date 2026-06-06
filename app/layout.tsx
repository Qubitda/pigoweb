import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono, Noto_Sans_Arabic, Noto_Sans_JP } from 'next/font/google'
import { getLocale } from 'next-intl/server'
import { localeDirections, type Locale } from '@/i18n/config'
import { siteUrl } from '@/lib/site'
import './globals.css'

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] })
const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})
const notoArabic = Noto_Sans_Arabic({
  variable: '--font-arabic',
  subsets: ['arabic'],
  weight: ['400', '500', '600', '700'],
})
const notoJapanese = Noto_Sans_JP({
  variable: '--font-japanese',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  preload: false,
  display: 'swap',
  fallback: [
    'Hiragino Sans',
    'Hiragino Kaku Gothic ProN',
    'Yu Gothic UI',
    'Meiryo',
    'sans-serif',
  ],
})

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Pigomass",
    template: "%s | Pigomass",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#fafafa' },
    { media: '(prefers-color-scheme: dark)', color: '#0a0a0a' },
  ],
  width: 'device-width',
  initialScale: 1,
  colorScheme: 'dark light',
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const locale = await getLocale()
  const dir = localeDirections[locale as Locale] ?? 'ltr'
  const fontFamily =
    locale === 'ar'
      ? 'var(--font-arabic)'
      : locale === 'ja'
        ? 'var(--font-japanese)'
        : 'var(--font-geist-sans)'

  return (
    <html
      lang={locale}
      dir={dir}
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${notoArabic.variable} ${notoJapanese.variable} bg-background`}
    >
      <body
        className="font-sans antialiased"
        style={{ fontFamily }}
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  )
}
