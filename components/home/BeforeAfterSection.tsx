"use client"
import { useEffect, useRef, useState } from "react"
import { createClient } from "@/lib/supabase/client"

type Pair = { id: string; label: string; before_url: string; after_url: string }

function Slider({ before, after, label }: { before: string; after: string; label: string }) {
  const [pos, setPos] = useState(50)
  const ref = useRef<HTMLDivElement>(null)

  const handleMove = (clientX: number) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    setPos(Math.min(Math.max(((clientX - rect.left) / rect.width) * 100, 0), 100))
  }

  return (
    <div className="rounded-2xl overflow-hidden border border-stone-100 shadow-sm">
      <div
        ref={ref}
        className="relative aspect-[4/3] cursor-col-resize select-none"
        onMouseMove={(e) => handleMove(e.clientX)}
        onTouchMove={(e) => handleMove(e.touches[0].clientX)}
      >
        {/* Before */}
        <img src={before} alt="Before" className="absolute inset-0 w-full h-full object-cover" />

        {/* After */}
        <div className="absolute inset-0 overflow-hidden" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
          <img src={after} alt="After" className="absolute inset-0 w-full h-full object-cover" />
        </div>

        {/* Divider */}
        <div className="absolute top-0 bottom-0 w-0.5 bg-white shadow-lg pointer-events-none" style={{ left: `${pos}%` }}>
          <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-white shadow-md flex items-center justify-center text-stone-500 text-xs font-bold">⇔</div>
        </div>

        <span className="absolute bottom-2 left-3 text-xs font-medium bg-black/40 text-white px-2 py-0.5 rounded-full">Before</span>
        <span className="absolute bottom-2 right-3 text-xs font-medium bg-rose-500/80 text-white px-2 py-0.5 rounded-full">After</span>
      </div>
      <div className="px-4 py-3 bg-white">
        <p className="text-sm font-semibold text-stone-700">{label}</p>
        <p className="text-xs text-stone-400">Drag to compare</p>
      </div>
    </div>
  )
}

export default function BeforeAfterSection() {
  const [pairs, setPairs] = useState<Pair[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    createClient()
      .from("before_after")
      .select("id, label, before_url, after_url")
      .eq("is_active", true)
      .order("sort_order")
      .then(({ data }) => { setPairs(data ?? []); setLoading(false) })
  }, [])

  if (!loading && pairs.length === 0) return null

  return (
    <section className="bg-white py-16">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-10">
          <p className="text-xs font-semibold uppercase tracking-widest text-rose-400 mb-2">Transformations</p>
          <h2 className="text-2xl md:text-3xl font-bold text-stone-900">See the difference</h2>
          <p className="text-sm text-stone-400 mt-2 max-w-md mx-auto">Drag the slider to see what a plain blouse becomes with our embroidery work</p>
        </div>

        {loading ? (
          <div className="grid md:grid-cols-2 gap-6">
            {[0, 1].map((i) => <div key={i} className="rounded-2xl aspect-[4/3] bg-stone-100 animate-pulse" />)}
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-6">
            {pairs.map((p) => <Slider key={p.id} before={p.before_url} after={p.after_url} label={p.label} />)}
          </div>
        )}
      </div>
    </section>
  )
}