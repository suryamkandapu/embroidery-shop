import { createClient } from "@/lib/supabase/client"
import type { Design } from "@/types/design"

export async function getVisibleDesigns(): Promise<Design[]> {
  const supabase = createClient()
  const { data, error } = await supabase
    .from("designs")
    .select("*, category:categories(id, name, slug)")
    .eq("is_visible", true)
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: false })

  if (error) throw error
  return data ?? []
}

export async function getBestSellers(): Promise<Design[]> {
  const supabase = createClient()
  const { data, error } = await supabase
    .from("designs")
    .select("*, category:categories(id, name, slug)")
    .eq("is_visible", true)
    .eq("is_best_seller", true)
    .order("sort_order", { ascending: true })
    .limit(6)

  if (error) throw error
  return data ?? []
}

export async function getTrendingDesigns(): Promise<Design[]> {
  const supabase = createClient()
  const { data, error } = await supabase
    .from("designs")
    .select("*, category:categories(id, name, slug)")
    .eq("is_visible", true)
    .eq("is_trending", true)
    .order("sort_order", { ascending: true })
    .limit(6)

  if (error) throw error
  return data ?? []
}

export async function getNewArrivals(): Promise<Design[]> {
  const supabase = createClient()
  const { data, error } = await supabase
    .from("designs")
    .select("*, category:categories(id, name, slug)")
    .eq("is_visible", true)
    .eq("is_new_arrival", true)
    .order("created_at", { ascending: false })
    .limit(6)

  if (error) throw error
  return data ?? []
}

export async function getDesignById(id: string): Promise<Design | null> {
  const supabase = createClient()
  const { data, error } = await supabase
    .from("designs")
    .select("*, category:categories(id, name, slug)")
    .eq("id", id)
    .eq("is_visible", true)
    .single()

  if (error) return null
  return data
}

export async function getDesignsByCategory(
  categorySlug: string
): Promise<Design[]> {
  const supabase = createClient()

  if (categorySlug === "all") return getVisibleDesigns()

  const { data, error } = await supabase
    .from("designs")
    .select("*, category:categories(id, name, slug)")
    .eq("is_visible", true)
    .eq("categories.slug", categorySlug)
    .order("sort_order", { ascending: true })

  if (error) throw error
  return data ?? []
}
