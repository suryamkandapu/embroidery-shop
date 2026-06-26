import { MetadataRoute } from "next"
import { createClient } from "@/lib/supabase/server"
import { siteConfig } from "@/lib/seo"

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const supabase = await createClient()
  const { data: designs } = await supabase
    .from("designs")
    .select("id, created_at")
    .eq("is_visible", true)

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: siteConfig.url,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${siteConfig.url}/gallery`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${siteConfig.url}/about`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ]

  const designRoutes: MetadataRoute.Sitemap = (designs ?? []).map((d) => ({
    url: `${siteConfig.url}/design/${d.id}`,
    lastModified: new Date(d.created_at),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }))

  return [...staticRoutes, ...designRoutes]
}
