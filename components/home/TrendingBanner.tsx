"use client"
import { Flame } from "lucide-react"
import { motion } from "framer-motion"

const trends = [
  "Zari gold bridal blouse",
  "Mirror work sleeves",
  "Thread floral back",
  "Cutwork collar",
  "Sequence yoke",
  "Kashmiri hand embroidery",
]

export default function TrendingBanner() {
  return (
    <div className="bg-rose-600 text-white overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 py-2.5 flex items-center gap-3">
        <div className="flex items-center gap-1.5 shrink-0 text-rose-200">
          <Flame size={14} fill="currentColor" />
          <span className="text-xs font-semibold uppercase tracking-widest">Trending</span>
        </div>
        <div className="overflow-hidden flex-1">
          <motion.div
            animate={{ x: ["0%", "-50%"] }}
            transition={{ repeat: Infinity, duration: 18, ease: "linear" }}
            className="flex gap-8 whitespace-nowrap"
          >
            {[...trends, ...trends].map((t, i) => (
              <span key={i} className="text-sm text-rose-100 flex items-center gap-3">
                {t}
                <span className="text-rose-400">·</span>
              </span>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  )
}
