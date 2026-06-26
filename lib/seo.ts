import type { Metadata } from "next"

export const siteConfig = {
  name: "Stitch & Shine",
  tagline: "Premium Blouse Embroidery in Hyderabad",
  description:
    "Handcrafted blouse embroidery in Hyderabad — zari, mirror work, thread florals, cutwork and more. Custom orders made to measure. WhatsApp us to enquire.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  keywords: [
    "blouse embroidery Hyderabad",
    "hand embroidery blouse",
    "zari work blouse",
    "mirror work blouse",
    "custom blouse embroidery",
    "bridal blouse embroidery",
    "thread embroidery blouse",
    "cutwork blouse",
    "embroidery work Hyderabad",
    "blouse design Hyderabad",
  ],
  locale: "en_IN",
  twitterHandle: "@stitchandshine",
}

export function buildMetadata({
  title,
  description,
  image,
  path = "",
  noIndex = false,
}: {
  title?: string
  description?: string
  image?: string
  path?: string
  noIndex?: boolean
}): Metadata {
  const fullTitle = title
    ? `${title} | ${siteConfig.name}`
    : `${siteConfig.name} | ${siteConfig.tagline}`

  const metaDesc = description ?? siteConfig.description
  const metaImage = image ?? `${siteConfig.url}/og-image.jpg`
  const canonicalUrl = `${siteConfig.url}${path}`

  return {
    title: fullTitle,
    description: metaDesc,
    keywords: siteConfig.keywords,
    authors: [{ name: siteConfig.name }],
    creator: siteConfig.name,
    metadataBase: new URL(siteConfig.url),
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: fullTitle,
      description: metaDesc,
      url: canonicalUrl,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      type: "website",
      images: [
        {
          url: metaImage,
          width: 1200,
          height: 630,
          alt: fullTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: metaDesc,
      images: [metaImage],
      creator: siteConfig.twitterHandle,
    },
    robots: noIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
          },
        },
  }
}
