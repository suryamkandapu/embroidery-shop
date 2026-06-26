"use client"
import { useState } from "react"
import { motion } from "framer-motion"
import { MessageCircle, ArrowLeft, Share2, ZoomIn, X } from "lucide-react"
import Link from "next/link"
import { toast } from "sonner"
import type { Design } from "@/types/design"
import { buildWhatsAppUrl } from "@/lib/whatsapp"
import { cn } from "@/utils/cn"

interface Props { design: Design }

const tagMap = {
  is_best_seller: { label: "Best seller", className: "bg-rose-100 text-rose-600" },
  is_trending:    { label: "Trending",    className: "bg-violet-100 text-violet-600" },
  is_new_arrival: { label: "New arrival", className: "bg-emerald-100 text-emerald-600" },
} as const

export default function DesignDetail({ design }: Props) {
  const [zoomed, setZoomed] = useState(false)
  const tag = (Object.keys(tagMap) as Array<keyof typeof tagMap>).find((k) => design[k])
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"

  const whatsappUrl = buildWhatsAppUrl({
    name: design.name,
    code: design.code,
    category: design.category?.name ?? "Blouse",
    imageUrl: design.image_url,
    pageUrl: `${siteUrl}/design/${design.id}`,
  })

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: design.name,
          text: `Check out this blouse embroidery design: ${design.name}`,
          url: window.location.href,
        })
      } catch (err) {
        if ((err as Error).name !== "AbortError") console.error("Share failed:", err)
      }
    } else {
      await navigator.clipboard.writeText(window.location.href)
      toast.success("Link copied!")
    }
  }

  return (
    <main className="max-w-6xl mx-auto px-4 py-6 md:py-8">
      {/* Back */}
      <Link
        href="/gallery"
        className="inline-flex items-center gap-1.5 text-sm text-stone-500 hover:text-stone-900 mb-6 transition-colors"
      >
        <ArrowLeft size={15} /> Back to gallery
      </Link>

      <div className="grid md:grid-cols-2 gap-6 md:gap-10 items-start">
        {/* Image */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div
            className="aspect-square rounded-2xl overflow-hidden bg-rose-50 cursor-zoom-in relative"
            onClick={() => setZoomed(true)}
          >
            <img
              src={design.image_url}
              alt={design.name}
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute bottom-3 right-3 bg-white/80 backdrop-blur rounded-full p-2 text-stone-500">
              <ZoomIn size={16} />
            </div>
            {tag && (
              <span className={cn(
                "absolute top-3 left-3 text-xs font-semibold px-2.5 py-1 rounded-full",
                tagMap[tag].className
              )}>
                {tagMap[tag].label}
              </span>
            )}
          </div>
        </motion.div>

        {/* Info */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex flex-col gap-4 md:gap-5"
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-rose-400 mb-1">
              {design.category?.name ?? "Blouse embroidery"}
            </p>
            <h1 className="text-2xl md:text-3xl font-bold text-stone-900 leading-snug">
              {design.name}
            </h1>
            <p className="text-sm text-stone-400 mt-1">Design code: #{design.code}</p>
          </div>

          {design.description && (
            <p className="text-sm text-stone-500 leading-relaxed border-l-2 border-rose-200 pl-4">
              {design.description}
            </p>
          )}

          {/* Info chips */}
          <div className="grid grid-cols-2 gap-2 md:gap-3">
            {[
              { label: "Type", value: "Hand embroidery" },
              { label: "Made to", value: "Order" },
              { label: "Delivery", value: "5–10 working days" },
              { label: "Customisable", value: "Yes" },
            ].map((item) => (
              <div key={item.label} className="bg-stone-50 rounded-xl px-3 md:px-4 py-2.5 md:py-3">
                <p className="text-[10px] md:text-xs text-stone-400">{item.label}</p>
                <p className="text-xs md:text-sm font-semibold text-stone-700 mt-0.5">{item.value}</p>
              </div>
            ))}
          </div>

          {/* CTAs — sticky on mobile */}
          <div className="flex flex-col gap-2.5">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2.5 bg-emerald-500 hover:bg-emerald-600 active:bg-emerald-700 text-white font-semibold py-3.5 rounded-2xl transition-colors text-sm shadow-lg shadow-emerald-100"
            >
              <MessageCircle size={18} />
              Enquire on WhatsApp
            </a>
            <p className="text-xs text-stone-400 text-center">
              Design details are pre-filled — just tap send
            </p>
            <button
              onClick={handleShare}
              className="flex items-center justify-center gap-2 text-sm text-stone-500 hover:text-stone-900 border border-stone-200 hover:border-stone-400 py-2.5 rounded-2xl transition-all active:bg-stone-50"
            >
              <Share2 size={14} /> Share this design
            </button>
          </div>

          {/* Trust note */}
          <div className="bg-rose-50 rounded-2xl px-4 py-3 flex items-start gap-3">
            <span className="text-lg mt-0.5">🪡</span>
            <div>
              <p className="text-xs font-semibold text-stone-700">Every piece is made to order</p>
              <p className="text-xs text-stone-400 mt-0.5 leading-relaxed">
                Share your fabric details over WhatsApp and we'll craft this design exactly for you.
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Zoom modal */}
      {zoomed && (
        <div
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={() => setZoomed(false)}
        >
          <button className="absolute top-4 right-4 text-white/70 hover:text-white">
            <X size={24} />
          </button>
          <img
            src={design.image_url}
            alt={design.name}
            className="max-w-full max-h-full rounded-xl object-contain"
          />
        </div>
      )}
    </main>
  )
}
