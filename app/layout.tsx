import type { Metadata, Viewport } from 'next'
import Script from 'next/script'
import { getLocale } from 'next-intl/server'
import { localeDirections, type Locale } from '@/i18n/config'
import {
  geistSans,
  localeFontFamily,
  notoArabic,
  notoJapanese,
} from '@/lib/fonts'
import { siteUrl } from '@/lib/site'
import './globals.css'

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
  const locale = (await getLocale()) as Locale
  const dir = localeDirections[locale] ?? 'ltr'

  return (
    <html
      lang={locale}
      dir={dir}
      suppressHydrationWarning
      className={`${geistSans.variable} ${notoArabic.variable} ${notoJapanese.variable} bg-background`}
    >
      <head>
        <link rel="preconnect" href="https://i.ytimg.com" />
        <link rel="dns-prefetch" href="https://challenges.cloudflare.com" />
      </head>
      <body
        className="font-sans antialiased"
        style={{ fontFamily: localeFontFamily(locale) }}
        suppressHydrationWarning
      >
        {process.env.NODE_ENV === 'development' && (
          <Script id="strip-cursor-dev-refs" strategy="beforeInteractive">
            {`(function(){function strip(){document.querySelectorAll("[data-cursor-ref]").forEach(function(el){el.removeAttribute("data-cursor-ref")})}strip();new MutationObserver(strip).observe(document.documentElement,{subtree:true,attributes:true,attributeFilter:["data-cursor-ref"]})})();`}
          </Script>
        )}
        {children}
      </body>
    </html>
  )
}
