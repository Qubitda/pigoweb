import Image from "next/image"
import { cn } from "@/lib/utils"

/** Brand assets in /public */
export const brandAssets = {
  cloud: "/logo-cloud.png",
  icon: "/logo-icon.png",
  full: "/logo.png",
  stacked: "/logo-stacked.png",
} as const

type LogoProps = {
  variant?: "full" | "icon" | "cloud" | "stacked"
  size?: "header" | "footer" | "icon" | "hero"
  className?: string
  priority?: boolean
  alt?: string
}

const sizeClasses = {
  header: "h-10 w-auto max-w-[160px] sm:h-11 sm:max-w-[180px]",
  footer: "h-11 w-auto max-w-[180px] sm:h-12",
  icon: "h-9 w-9",
  hero: "h-28 w-28 sm:h-32 sm:w-32 md:h-36 md:w-36",
}

const imageBlend = "object-contain [mix-blend-mode:lighten]"

/** Intrinsic dimensions aligned to CSS display size (unoptimized PNGs). */
const intrinsicSizes = {
  icon: { width: 36, height: 36 },
  hero: { width: 144, height: 144 },
  header: { width: 180, height: 48 },
  footer: { width: 180, height: 52 },
} as const

function imageLoadProps(priority: boolean) {
  return priority
    ? { priority: true as const, loading: "eager" as const, fetchPriority: "high" as const }
    : { loading: "lazy" as const }
}

export function Logo({
  variant = "full",
  size = "header",
  className,
  priority = false,
  alt = "Pigomass",
}: LogoProps) {
  const eager = priority || (variant === "cloud" && size === "hero")
  const load = imageLoadProps(eager)

  if (variant === "icon") {
    const dims = intrinsicSizes.icon
    return (
      <Image
        src={brandAssets.icon}
        alt={alt}
        width={dims.width}
        height={dims.height}
        className={cn(sizeClasses.icon, imageBlend, className)}
        {...load}
        unoptimized
      />
    )
  }

  if (variant === "cloud") {
    const dims = size === "hero" ? intrinsicSizes.hero : intrinsicSizes.icon
    return (
      <Image
        src={brandAssets.cloud}
        alt={alt}
        width={dims.width}
        height={dims.height}
        className={cn(
          sizeClasses[size === "hero" ? "hero" : "icon"],
          imageBlend,
          "drop-shadow-[0_0_24px_rgba(91,196,233,0.35)]",
          className
        )}
        {...load}
        unoptimized
      />
    )
  }

  const src = variant === "stacked" ? brandAssets.stacked : brandAssets.full
  const dims =
    size === "footer"
      ? intrinsicSizes.footer
      : size === "hero"
        ? intrinsicSizes.hero
        : intrinsicSizes.header

  return (
    <Image
      src={src}
      alt={alt}
      width={dims.width}
      height={dims.height}
      className={cn(sizeClasses[size], imageBlend, className)}
      {...load}
      unoptimized
    />
  )
}
