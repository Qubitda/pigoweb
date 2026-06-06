import Link from "next/link"
import { cookies } from "next/headers"
import type { Metadata } from "next"
import { defaultLocale, locales, type Locale } from "@/i18n/config"

async function resolveLocale(): Promise<Locale> {
  const cookieStore = await cookies()
  const fromCookie = cookieStore.get("NEXT_LOCALE")?.value
  if (fromCookie && locales.includes(fromCookie as Locale)) {
    return fromCookie as Locale
  }
  return defaultLocale
}

export async function generateMetadata(): Promise<Metadata> {
  const locale = await resolveLocale()
  const { notFound: copy } = (await import(`@/messages/${locale}.json`)).default

  return {
    title: { absolute: copy.title },
    description: copy.description,
    robots: { index: false, follow: true },
  }
}

export default async function NotFound() {
  const locale = await resolveLocale()
  const { notFound: copy } = (await import(`@/messages/${locale}.json`)).default

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-6">
      <div className="mx-auto max-w-md text-center">
        <p className="text-sm font-semibold uppercase tracking-wider text-accent">404</p>
        <h1 className="mt-2 text-3xl font-bold text-foreground">{copy.title}</h1>
        <p className="mt-4 text-muted-foreground">{copy.description}</p>
        <Link
          href={`/${locale}`}
          className="mt-8 inline-flex rounded-lg bg-accent px-6 py-3 text-sm font-medium text-white hover:bg-accent/90"
        >
          {copy.backHome}
        </Link>
      </div>
    </main>
  )
}
