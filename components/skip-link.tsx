import { getTranslations } from "next-intl/server"

export async function SkipLink() {
  const t = await getTranslations("common.a11y")

  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[200] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white focus:outline-none"
    >
      {t("skipToContent")}
    </a>
  )
}
