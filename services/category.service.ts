import { createClient } from "@/lib/supabase/client"
import type { Category } from "@/types/category"

export async function getCategories(): Promise<Category[]> {
  const supabase = createClient()
  const { data, error } = await supabase
    .from("categories")
    .select("*")
    .order("sort_order", { ascending: true })

  if (error) throw error
  return data ?? []
}
