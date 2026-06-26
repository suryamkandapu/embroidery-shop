"use client"
import { useCategories } from "@/hooks/useCategories"
import { useFilterStore } from "@/store/filter-store"
import { cn } from "@/utils/cn"

const tags = [
  { value: "all", label: "All" },
  { value: "best_seller", label: "Best sellers" },
  { value: "trending", label: "Trending" },
  { value: "new_arrival", label: "New arrivals" },
] as const

export default function FilterBar() {
  const { categories, loading } = useCategories()
  const { activeCategory, activeTag, setCategory, setTag } = useFilterStore()

  return (
    <div className="sticky top-14 md:top-16 z-40 bg-white border-b border-stone-100 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 py-2.5 flex flex-col gap-2">
        {/* Tag pills */}
        <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide">
          {tags.map((t) => (
            <button
              key={t.value}
              onClick={() => setTag(t.value)}
              className={cn(
                "shrink-0 text-xs font-medium px-3 py-1.5 rounded-full border transition-all",
                activeTag === t.value
                  ? "bg-stone-900 text-white border-stone-900"
                  : "bg-white text-stone-500 border-stone-200 active:bg-stone-50"
              )}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Category pills */}
        <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide">
          <button
            onClick={() => setCategory("all")}
            className={cn(
              "shrink-0 text-xs font-medium px-3 py-1.5 rounded-full border transition-all",
              activeCategory === "all"
                ? "bg-rose-500 text-white border-rose-500"
                : "bg-white text-stone-500 border-stone-200 active:bg-rose-50"
            )}
          >
            All styles
          </button>
          {loading
            ? Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="h-7 w-16 rounded-full bg-stone-100 animate-pulse shrink-0" />
              ))
            : categories.filter((c) => c.slug !== "all").map((c) => (
                <button
                  key={c.id}
                  onClick={() => setCategory(c.slug)}
                  className={cn(
                    "shrink-0 text-xs font-medium px-3 py-1.5 rounded-full border transition-all",
                    activeCategory === c.slug
                      ? "bg-rose-500 text-white border-rose-500"
                      : "bg-white text-stone-500 border-stone-200 active:bg-rose-50"
                  )}
                >
                  {c.name}
                </button>
              ))}
        </div>
      </div>
    </div>
  )
}
