import { getTranslations } from "next-intl/server"
import { brandAssets } from "@/components/logo"
import {
  contactEmail,
  contactPhone,
  siteName,
  siteUrl,
  absoluteUrl,
} from "@/lib/site"
import type { Locale } from "@/i18n/config"
import {
  heroYoutubeVideoId,
  productYoutubeVideos,
  socialLinks,
  videoUploadDates,
  youtubeEmbedUrl,
  youtubeThumbnailUrl,
  youtubeWatchUrl,
} from "@/lib/videos"
import { legalPagePath, type LegalPageSlug } from "@/lib/legal-pages"
import { SEO_PAGE_KEYS, seoPagePath, type SeoPageSlug } from "@/lib/seo-pages"

type FaqItem = {
  question: string
  answer: string
}

type StructuredDataProps = {
  locale: string
  pageSlug?: SeoPageSlug
  legalSlug?: LegalPageSlug
}

export async function StructuredData({
  locale,
  pageSlug,
  legalSlug,
}: StructuredDataProps) {
  const loc = locale as Locale
  const metaT = await getTranslations({ locale, namespace: "meta" })
  let pageTitle = metaT("title")
  let pageDescription = metaT("description")
  let pagePath = ""

  if (pageSlug) {
    const pt = await getTranslations({
      locale,
      namespace: `seoPages.${SEO_PAGE_KEYS[pageSlug]}.meta`,
    })
    pageTitle = pt("title")
    pageDescription = pt("description")
    pagePath = seoPagePath(pageSlug).slice(1)
  } else if (legalSlug) {
    const lt = await getTranslations({
      locale,
      namespace: `legalPages.${legalSlug}.meta`,
    })
    pageTitle = lt("title")
    pageDescription = lt("description")
    pagePath = legalPagePath(legalSlug).slice(1)
  }

  const pageUrl = absoluteUrl(loc, pagePath)
  const ogImageUrl = `${siteUrl}/${locale}/opengraph-image`

  const graph: Record<string, unknown>[] = [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: siteName,
      url: siteUrl,
      logo: {
        "@type": "ImageObject",
        url: `${siteUrl}${brandAssets.cloud}`,
        width: 890,
        height: 825,
      },
      image: `${siteUrl}${brandAssets.full}`,
      email: contactEmail,
      telephone: contactPhone,
      description: metaT("description"),
      address: {
        "@type": "PostalAddress",
        addressLocality: "Istanbul",
        addressCountry: "TR",
      },
      contactPoint: [
        {
          "@type": "ContactPoint",
          contactType: "sales",
          email: contactEmail,
          telephone: contactPhone,
          availableLanguage: [
            "English",
            "Turkish",
            "German",
            "Spanish",
            "Arabic",
            "Japanese",
          ],
        },
      ],
      sameAs: [
        socialLinks.linkedin,
        socialLinks.instagram,
        socialLinks.youtube,
        "https://erp.pigomass.com",
      ],
    },
    {
      "@type": "LocalBusiness",
      "@id": `${siteUrl}/#localbusiness`,
      name: siteName,
      url: siteUrl,
      image: `${siteUrl}${brandAssets.full}`,
      telephone: contactPhone,
      email: contactEmail,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Istanbul",
        addressCountry: "TR",
      },
      parentOrganization: { "@id": `${siteUrl}/#organization` },
      areaServed: "Worldwide",
      priceRange: "$$",
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: siteName,
      description: metaT("description"),
      publisher: { "@id": `${siteUrl}/#organization` },
      inLanguage: ["en", "de", "es", "ar", "ja", "tr"],
    },
    {
      "@type": "WebPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: pageTitle,
      description: pageDescription,
      isPartOf: { "@id": `${siteUrl}/#website` },
      about: { "@id": `${siteUrl}/#organization` },
      inLanguage: locale,
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: pageSlug
          ? `${siteUrl}/${locale}/solutions/${pageSlug}/opengraph-image`
          : ogImageUrl,
      },
    },
  ]

  if (!legalSlug) {
    graph.push({
      "@type": "SoftwareApplication",
      name: siteName,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      description: pageDescription,
      url: pageUrl,
      offers: {
        "@type": "Offer",
        url: absoluteUrl(loc, "#contact"),
        priceCurrency: "USD",
        availability: "https://schema.org/InStock",
        price: "50",
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          price: "50",
          priceCurrency: "USD",
          unitText: "user/month",
        },
        description: "Introductory offer from $50/user/month — contact for a demo",
      },
      provider: { "@id": `${siteUrl}/#organization` },
      featureList: [
        "CRM",
        "Reservation Management",
        "Tour Operations",
        "Supplier Management",
        "Financial Monitoring",
        "Business Intelligence",
        "Air Ticketing",
        "Field Operations Mobile App",
      ],
    })
  }

  if (!pageSlug && !legalSlug) {
    const faqT = await getTranslations({ locale, namespace: "faq" })
    const faqItems = faqT.raw("items") as FaqItem[]
    const videosT = await getTranslations({ locale, namespace: "videos" })

    graph.push({
      "@type": "FAQPage",
      "@id": `${pageUrl}#faq`,
      mainEntity: faqItems.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    })

    graph.push({
      "@type": "ItemList",
      name: "Pigomass Customers",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Dorak Holding",
          url: "https://dorakholding.com.tr/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "H.I.S Global",
          url: "https://www.hisglobal.com.tr/tr",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Karavan Travel",
          url: "https://www.karavantravel.com/",
        },
        {
          "@type": "ListItem",
          position: 4,
          name: "Marengo",
          url: "https://marengotrvl.com/",
        },
        {
          "@type": "ListItem",
          position: 5,
          name: "Touch DMC",
          url: "https://www.touchdmc.com/",
        },
        { "@type": "ListItem", position: 6, name: "Bacchus Events" },
      ],
    })

    graph.push({
      "@type": "VideoObject",
      name: pageTitle,
      description: pageDescription,
      contentUrl: youtubeWatchUrl(heroYoutubeVideoId),
      embedUrl: youtubeEmbedUrl(heroYoutubeVideoId),
      uploadDate: videoUploadDates.presentation,
      thumbnailUrl: youtubeThumbnailUrl(heroYoutubeVideoId),
    })

    graph.push({
      "@type": "ItemList",
      name: "Pigomass Product Videos",
      itemListElement: productYoutubeVideos.map((video, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: videosT(`items.${video.key}`),
        url: youtubeWatchUrl(video.id),
      })),
    })
  }

  if (pageSlug) {
    const st = await getTranslations({
      locale,
      namespace: `seoPages.${SEO_PAGE_KEYS[pageSlug]}`,
    })

    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: st("breadcrumbHome"),
          item: absoluteUrl(loc),
        },
        {
          "@type": "ListItem",
          position: 2,
          name: st("breadcrumbSolutions"),
          item: `${absoluteUrl(loc)}#solutions`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: pageTitle,
          item: pageUrl,
        },
      ],
    })
  }

  if (legalSlug) {
    const lt = await getTranslations({
      locale,
      namespace: `legalPages.${legalSlug}`,
    })

    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: lt("breadcrumbHome"),
          item: absoluteUrl(loc),
        },
        {
          "@type": "ListItem",
          position: 2,
          name: lt("breadcrumb"),
          item: pageUrl,
        },
      ],
    })
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": graph,
        }),
      }}
    />
  )
}
