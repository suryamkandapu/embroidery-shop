"use client"
import Image from "next/image"
import Link from "next/link"
import { MessageCircle } from "lucide-react"
import { motion } from "framer-motion"
import { buildWhatsAppUrl } from "@/lib/whatsapp"
import { cn } from "@/utils/cn"
import type { Design } from "@/types/design"

interface Props {
  design: Design
  index?: number
}

const tagConfig = {
  is_best_seller: { label: "Best seller", className: "bg-rose-50 text-rose-600 border-rose-100" },
  is_trending: { label: "Trending", className: "bg-emerald-50 text-emerald-600 border-emerald-100" },
  is_new_arrival: { label: "New arrival", className: "bg-violet-50 text-violet-600 border-violet-100" },
}

export default function DesignCard({ design, index = 0 }: Props) {
  const tag = (["is_best_seller", "is_trending", "is_new_arrival"] as const).find(
    (k) => design[k]
  )

  const whatsappUrl = buildWhatsAppUrl({
    name: design.name,
    code: design.code,
    category: design.category?.name ?? "Embroidery",
    imageUrl: design.image_url,
    pageUrl: `${process.env.NEXT_PUBLIC_SITE_URL ?? ""}/design/${design.id}`,
  })

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.07 }}
      className="group bg-white rounded-2xl overflow-hidden border border-stone-100 shadow-sm hover:shadow-md transition-shadow"
    >
      {/* Image */}
      <Link href={`/design/${design.id}`} className="block relative aspect-square overflow-hidden bg-stone-50">
        {design.image_url ? (
          <Image
            src={design.image_url}
            alt={design.name}
            fill
            sizes="(max-width: 768px) 50vw, 25vw"
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-stone-300 text-4xl">
            🧵
          </div>
        )}

        {/* Tag badge */}
        {tag && (
          <span
            className={cn(
              "absolute top-2.5 left-2.5 text-[10px] font-medium px-2 py-0.5 rounded-full border",
              tagConfig[tag].className
            )}
          >
            {tagConfig[tag].label}
          </span>
        )}
      </Link>

      {/* Info */}
      <div className="p-3.5 flex flex-col gap-2.5">
        <div>
          <Link href={`/design/${design.id}`}>
            <p className="text-sm font-medium text-stone-900 hover:text-rose-500 transition-colors line-clamp-1">
              {design.name}
            </p>
          </Link>
          <p className="text-xs text-stone-400 mt-0.5">
            #{design.code} · {design.category?.name ?? "Embroidery"}
          </p>
        </div>

        {/* WhatsApp button */}
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1.5 bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-medium py-2 rounded-xl transition-colors"
        >
          <MessageCircle size={13} />
          Enquire on WhatsApp
        </a>
      </div>
    </motion.div>
  )
}
