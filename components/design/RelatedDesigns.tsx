"use client"
import { useEffect, useState } from "react"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { getVisibleDesigns } from "@/services/design.service"
import DesignCard from "@/components/home/DesignCard"
import DesignCardSkeleton from "@/components/home/DesignCardSkeleton"
import type { Design } from "@/types/design"

export default function RelatedDesigns({ currentId, categoryId }: { currentId: string; categoryId: string }) {
  const [designs, setDesigns] = useState<Design[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getVisibleDesigns()
      .then((all) =>
        setDesigns(
          all
            .filter((d) => d.id !== currentId && d.category_id === categoryId)
            .slice(0, 4)
        )
      )
      .finally(() => setLoading(false))
  }, [currentId, categoryId])

  if (!loading && designs.length === 0) return null

  return (
    <section className="max-w-6xl mx-auto px-4 py-12 border-t border-stone-100">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-bold text-stone-900">You might also like</h2>
        <Link href="/gallery" className="text-sm text-stone-400 hover:text-stone-900 flex items-center gap-1 transition-colors">
          View all <ArrowRight size={13} />
        </Link>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {loading
          ? Array.from({ length: 4 }).map((_, i) => <DesignCardSkeleton key={i} />)
          : designs.map((d, i) => <DesignCard key={d.id} design={d} index={i} />)}
      </div>
    </section>
  )
}
