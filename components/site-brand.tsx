import { getTranslations } from "next-intl/server"
import { Link } from "@/i18n/navigation"
import { Logo } from "@/components/logo"
import { cn } from "@/lib/utils"

type SiteBrandProps = {
  className?: string
}

export async function SiteBrand({ className }: SiteBrandProps) {
  const t = await getTranslations("meta")

  return (
    <Link href="/" className={cn("inline-flex items-center", className)} aria-label="Pigomass">
      <Logo variant="full" size="header" priority alt={t("logoAlt")} />
    </Link>
  )
}
