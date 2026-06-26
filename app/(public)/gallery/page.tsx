import type { Metadata } from "next"
import { buildMetadata } from "@/lib/seo"
import FilterBar from "@/components/gallery/FilterBar"
import GalleryGrid from "@/components/gallery/GalleryGrid"
import ChatbotWidget from "@/components/home/ChatbotWidget"

export const metadata: Metadata = buildMetadata({
  title: "All Designs",
  description:
    "Browse all blouse embroidery designs — zari, mirror work, thread florals, cutwork and more. Filter by style, search by code, and enquire via WhatsApp.",
  path: "/gallery",
})

export default function GalleryPage() {
  return (
    <main>
      <div className="max-w-6xl mx-auto px-4 pt-8 pb-2">
        <h1 className="text-2xl md:text-3xl font-bold text-stone-900">All collections</h1>
        <p className="text-sm text-stone-400 mt-1">
          Handcrafted blouse embroidery — filter by style or occasion
        </p>
      </div>
      <FilterBar />
      <GalleryGrid />
      <ChatbotWidget />
    </main>
  )
}
