"use client"
import { useMemo, useState } from "react"
import { Search, X } from "lucide-react"
import { useAllDesigns } from "@/hooks/useDesigns"
import { useFilterStore } from "@/store/filter-store"
import DesignCard from "@/components/home/DesignCard"
import DesignCardSkeleton from "@/components/home/DesignCardSkeleton"
import type { Design } from "@/types/design"

function matchesTag(d: Design, tag: string) {
  if (tag === "all") return true
  if (tag === "best_seller") return d.is_best_seller
  if (tag === "trending") return d.is_trending
  if (tag === "new_arrival") return d.is_new_arrival
  return true
}

export default function GalleryGrid() {
  const { designs, loading } = useAllDesigns()
  const { activeCategory, activeTag } = useFilterStore()
  const [search, setSearch] = useState("")

  const filtered = useMemo(() => {
    return designs.filter((d) => {
      const catMatch =
        activeCategory === "all" || d.category?.slug === activeCategory
      const tagMatch = matchesTag(d, activeTag)
      const searchMatch =
        !search ||
        d.name.toLowerCase().includes(search.toLowerCase()) ||
        d.code.toLowerCase().includes(search.toLowerCase())
      return catMatch && tagMatch && searchMatch
    })
  }, [designs, activeCategory, activeTag, search])

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Search */}
      <div className="relative mb-6 max-w-sm">
        <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by name or code..."
          className="w-full pl-9 pr-8 py-2.5 text-sm bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:border-rose-300 transition-colors"
        />
        {search && (
          <button
            onClick={() => setSearch("")}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600"
          >
            <X size={13} />
          </button>
        )}
      </div>

      {/* Count */}
      {!loading && (
        <p className="text-xs text-stone-400 mb-5">
          {filtered.length} design{filtered.length !== 1 ? "s" : ""} found
        </p>
      )}

      {/* Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {loading
          ? Array.from({ length: 8 }).map((_, i) => <DesignCardSkeleton key={i} />)
          : filtered.length > 0
          ? filtered.map((d, i) => <DesignCard key={d.id} design={d} index={i} />)
          : (
            <div className="col-span-4 py-24 text-center">
              <p className="text-4xl mb-3">🪡</p>
              <p className="text-stone-500 font-medium">No designs found</p>
              <p className="text-stone-400 text-sm mt-1">Try a different filter or search term</p>
            </div>
          )}
      </div>
    </div>
  )
}
