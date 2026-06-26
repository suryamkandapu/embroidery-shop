"use client"
import Link from "next/link"
import { ArrowRight, TrendingUp } from "lucide-react"
import { useTrending } from "@/hooks/useDesigns"
import DesignCard from "./DesignCard"
import DesignCardSkeleton from "./DesignCardSkeleton"

export default function TrendingSection() {
  const { designs, loading } = useTrending()

  if (!loading && designs.length === 0) return null

  return (
    <section className="bg-stone-50 py-16">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-end justify-between mb-8">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <TrendingUp size={14} className="text-violet-500" />
              <p className="text-xs font-semibold uppercase tracking-widest text-violet-500">
                Trending
              </p>
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-stone-900">
              This week's picks
            </h2>
            <p className="text-sm text-stone-400 mt-1">
              Designs our clients are loving right now
            </p>
          </div>
          <Link
            href="/gallery?tag=trending"
            className="hidden md:flex items-center gap-1 text-sm text-stone-500 hover:text-stone-900 transition-colors"
          >
            See all <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {loading
            ? Array.from({ length: 4 }).map((_, i) => <DesignCardSkeleton key={i} />)
            : designs.slice(0, 8).map((d, i) => <DesignCard key={d.id} design={d} index={i} />)}
        </div>
      </div>
    </section>
  )
}
