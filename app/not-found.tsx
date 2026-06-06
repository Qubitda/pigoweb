import Link from "next/link"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: { absolute: "Page not found" },
  description: "The page you are looking for does not exist or may have been moved.",
  robots: { index: false, follow: true },
}

export default function NotFound() {
  return (
    <html lang="en">
      <body className="flex min-h-screen items-center justify-center bg-[#0a0a0a] text-[#fafafa]">
        <div className="mx-auto max-w-md px-6 text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-[#5bc4e9]">404</p>
          <h1 className="mt-2 text-3xl font-bold">Page not found</h1>
          <p className="mt-4 text-zinc-400">The page you are looking for does not exist.</p>
          <Link
            href="/en"
            className="mt-8 inline-flex rounded-lg bg-[#5bc4e9] px-6 py-3 text-sm font-medium text-[#0a0a0a] hover:bg-[#5bc4e9]/90"
          >
            Go to homepage
          </Link>
        </div>
      </body>
    </html>
  )
}
