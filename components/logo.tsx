import Image from "next/image"
import { cn } from "@/lib/utils"

/** Brand assets in /public — sourced from /image */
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

export function Logo({
  variant = "full",
  size = "header",
  className,
  priority = false,
  alt = "Pigomass",
}: LogoProps) {
  if (variant === "icon") {
    return (
      <Image
        src={brandAssets.icon}
        alt={alt}
        width={890}
        height={825}
        className={cn(sizeClasses.icon, imageBlend, className)}
        priority={priority}
        unoptimized
      />
    )
  }

  if (variant === "cloud") {
    return (
      <Image
        src={brandAssets.cloud}
        alt={alt}
        width={890}
        height={825}
        className={cn(
          sizeClasses[size === "hero" ? "hero" : "icon"],
          imageBlend,
          "drop-shadow-[0_0_24px_rgba(91,196,233,0.35)]",
          className
        )}
        priority={priority}
        unoptimized
      />
    )
  }

  const src = variant === "stacked" ? brandAssets.stacked : brandAssets.full

  return (
    <Image
      src={src}
      alt={alt}
      width={890}
      height={825}
      className={cn(sizeClasses[size], imageBlend, className)}
      priority={priority}
      unoptimized
    />
  )
}
