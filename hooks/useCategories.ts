"use client"
import { useEffect, useState } from "react"
import type { Category } from "@/types/category"
import { getCategories } from "@/services/category.service"

export function useCategories() {
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getCategories()
      .then(setCategories)
      .finally(() => setLoading(false))
  }, [])

  return { categories, loading }
}
