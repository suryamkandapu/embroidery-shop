import Link from "next/link"
import { ArrowLeft } from "lucide-react"

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
      <p className="text-5xl mb-4">🪡</p>
      <h2 className="text-xl font-bold text-stone-800 mb-2">Design not found</h2>
      <p className="text-stone-400 text-sm mb-6">
        This design may have been removed or is no longer available.
      </p>
      <Link
        href="/gallery"
        className="inline-flex items-center gap-2 bg-stone-900 text-white text-sm px-5 py-2.5 rounded-full hover:bg-stone-800 transition-colors"
      >
        <ArrowLeft size={14} />
        Back to gallery
      </Link>
    </div>
  )
}
