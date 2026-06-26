"use client"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { useBestSellers } from "@/hooks/useDesigns"
import DesignCard from "./DesignCard"
import DesignCardSkeleton from "./DesignCardSkeleton"

export default function BestSellersSection() {
  const { designs, loading } = useBestSellers()

  return (
    <section id="collections" className="max-w-6xl mx-auto px-4 py-16">
      <div className="flex items-end justify-between mb-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-rose-400 mb-1">
            Collections
          </p>
          <h2 className="text-2xl md:text-3xl font-bold text-stone-900">
            Best sellers
          </h2>
          <p className="text-sm text-stone-400 mt-1">
            Our most loved blouse embroidery designs
          </p>
        </div>
        <Link
          href="/gallery"
          className="hidden md:flex items-center gap-1 text-sm text-stone-500 hover:text-stone-900 transition-colors"
        >
          View all <ArrowRight size={14} />
        </Link>
      </div>

      <div className="flex gap-4 overflow-x-auto scrollbar-hide pb-3">
  {loading
    ? Array.from({ length: 4 }).map((_, i) => (
        <div key={i} className="shrink-0 w-52">
          <DesignCardSkeleton />
        </div>
      ))
    : designs.length > 0
    ? designs.slice(0, 8).map((d, i) => (
        <div key={d.id} className="shrink-0 w-52">
          <DesignCard design={d} index={i} />  {/* ← DesignCard not DesignCardSkeleton */}
        </div>
      ))
    : (
      <div className="py-16 text-center text-stone-400 text-sm w-full">
        No designs yet — add some from the admin panel.
      </div>
    )}
</div>

      <div className="mt-8 text-center md:hidden">
        <Link
          href="/gallery"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-stone-600 border border-stone-200 px-5 py-2.5 rounded-full hover:bg-stone-50 transition-colors"
        >
          View all designs <ArrowRight size={14} />
        </Link>
      </div>
    </section>
  )
}
