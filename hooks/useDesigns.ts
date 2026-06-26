"use client"
import { useEffect, useState } from "react"
import type { Design } from "@/types/design"
import {
  getBestSellers,
  getTrendingDesigns,
  getNewArrivals,
  getVisibleDesigns,
} from "@/services/design.service"

export function useBestSellers() {
  const [designs, setDesigns] = useState<Design[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getBestSellers()
      .then(setDesigns)
      .finally(() => setLoading(false))
  }, [])

  return { designs, loading }
}

export function useTrending() {
  const [designs, setDesigns] = useState<Design[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getTrendingDesigns()
      .then(setDesigns)
      .finally(() => setLoading(false))
  }, [])

  return { designs, loading }
}

export function useNewArrivals() {
  const [designs, setDesigns] = useState<Design[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getNewArrivals()
      .then(setDesigns)
      .finally(() => setLoading(false))
  }, [])

  return { designs, loading }
}

export function useAllDesigns() {
  const [designs, setDesigns] = useState<Design[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getVisibleDesigns()
      .then(setDesigns)
      .finally(() => setLoading(false))
  }, [])

  return { designs, loading }
}
