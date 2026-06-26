"use client"
import Link from "next/link"
import { MessageCircle } from "lucide-react"
import { motion } from "framer-motion"
import { cn } from "@/utils/cn"
import type { Design } from "@/types/design"
import { buildWhatsAppUrl } from "@/lib/whatsapp"

interface Props {
  design: Design
  index?: number
}

const tagConfig = {
  is_best_seller: { label: "Best seller", className: "bg-rose-100 text-rose-600" },
  is_trending: { label: "Trending", className: "bg-violet-100 text-violet-600" },
  is_new_arrival: { label: "New arrival", className: "bg-emerald-100 text-emerald-600" },
}

export default function DesignCard({ design, index = 0 }: Props) {
  const tag = (["is_best_seller", "is_trending", "is_new_arrival"] as const).find(
    (k) => design[k]
  )

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
  const whatsappUrl = buildWhatsAppUrl({
    name: design.name,
    code: design.code,
    category: design.category?.name ?? "Blouse",
    imageUrl: design.image_url,
    pageUrl: `${siteUrl}/design/${design.id}`,
  })

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.07 }}
      className="group bg-white rounded-2xl overflow-hidden border border-stone-100 hover:shadow-lg hover:shadow-stone-200/60 transition-all duration-300 flex flex-col"
    >
      {/* Image */}
      <Link href={`/design/${design.id}`} className="block relative overflow-hidden">
        <div className="aspect-square bg-rose-50 overflow-hidden">
          <img
            src={design.image_url}
            alt={design.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </div>
        {tag && (
          <span className={cn(
            "absolute top-2 left-2 text-[10px] font-semibold px-2 py-0.5 rounded-full",
            tagConfig[tag].className
          )}>
            {tagConfig[tag].label}
          </span>
        )}
      </Link>

      {/* Info */}
      <div className="p-3 flex flex-col flex-1 gap-2">
        <div className="flex-1">
          <Link href={`/design/${design.id}`}>
            <p className="font-semibold text-stone-800 text-xs md:text-sm leading-snug hover:text-rose-600 transition-colors line-clamp-2">
              {design.name}
            </p>
          </Link>
          <p className="text-[10px] md:text-xs text-stone-400 mt-0.5">#{design.code}</p>
        </div>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1 w-full bg-emerald-50 active:bg-emerald-500 hover:bg-emerald-500 text-emerald-600 hover:text-white active:text-white text-[10px] md:text-xs font-semibold py-2 rounded-xl transition-all duration-200"
        >
          <MessageCircle size={11} />
          Enquire
        </a>
      </div>
    </motion.div>
  )
}
