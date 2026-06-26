"use client"
import { useEffect, useState, useCallback } from "react"
import { Plus, Eye, EyeOff, Trash2, TrendingUp, Star, Sparkles, Search } from "lucide-react"
import { toast } from "sonner"
import { createClient } from "@/lib/supabase/client"
import { deleteFromCloudinary } from "@/lib/cloudinary/upload"
import UploadDesignModal from "@/components/admin/UploadDesignModal"
import type { Design } from "@/types/design"
import { cn } from "@/utils/cn"

export default function AdminDesignsPage() {
  const [designs, setDesigns] = useState<Design[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState("")
  const [showUpload, setShowUpload] = useState(false)
  const [deleting, setDeleting] = useState<string | null>(null)

  const fetchDesigns = useCallback(async () => {
    setLoading(true)
    const supabase = createClient()
    const { data } = await supabase
      .from("designs")
      .select("*, category:categories(id, name, slug)")
      .order("created_at", { ascending: false })
    setDesigns(data ?? [])
    setLoading(false)
  }, [])

  useEffect(() => { fetchDesigns() }, [fetchDesigns])

  const toggleVisible = async (design: Design) => {
    const supabase = createClient()
    const { error } = await supabase
      .from("designs")
      .update({ is_visible: !design.is_visible })
      .eq("id", design.id)
    if (error) return toast.error("Failed to update visibility")
    toast.success(design.is_visible ? "Design hidden" : "Design now visible")
    setDesigns((prev) =>
      prev.map((d) => d.id === design.id ? { ...d, is_visible: !d.is_visible } : d)
    )
  }

  const toggleTag = async (design: Design, tag: "is_trending" | "is_best_seller" | "is_new_arrival") => {
    const supabase = createClient()
    const newVal = !design[tag]
    const { error } = await supabase
      .from("designs")
      .update({ [tag]: newVal })
      .eq("id", design.id)
    if (error) return toast.error("Failed to update tag")
    setDesigns((prev) =>
      prev.map((d) => d.id === design.id ? { ...d, [tag]: newVal } : d)
    )
  }

  const deleteDesign = async (design: Design) => {
    if (!confirm(`Delete "${design.name}"? This cannot be undone.`)) return
    setDeleting(design.id)
    try {
      await deleteFromCloudinary(design.cloudinary_public_id)
      const supabase = createClient()
      await supabase.from("designs").delete().eq("id", design.id)
      toast.success("Design deleted")
      setDesigns((prev) => prev.filter((d) => d.id !== design.id))
    } catch {
      toast.error("Failed to delete design")
    } finally {
      setDeleting(null)
    }
  }

  const filtered = designs.filter((d) =>
    !search ||
    d.name.toLowerCase().includes(search.toLowerCase()) ||
    d.code.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-stone-900">Designs</h1>
          <p className="text-sm text-stone-400 mt-0.5">{designs.length} total</p>
        </div>
        <button
          onClick={() => setShowUpload(true)}
          className="flex items-center gap-2 bg-rose-500 hover:bg-rose-600 text-white text-sm font-semibold px-4 py-2.5 rounded-xl transition-colors"
        >
          <Plus size={15} />
          Upload design
        </button>
      </div>

      {/* Search */}
      <div className="relative mb-5 max-w-sm">
        <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by name or code..."
          className="w-full pl-9 pr-4 py-2.5 text-sm bg-white border border-stone-200 rounded-xl focus:outline-none focus:border-rose-300"
        />
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-stone-100 overflow-hidden">
        {loading ? (
          <div className="divide-y divide-stone-50">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="flex items-center gap-4 px-5 py-4 animate-pulse">
                <div className="w-12 h-12 rounded-xl bg-stone-100 shrink-0" />
                <div className="flex-1 flex flex-col gap-2">
                  <div className="h-3.5 bg-stone-100 rounded w-40" />
                  <div className="h-3 bg-stone-100 rounded w-24" />
                </div>
              </div>
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="py-20 text-center">
            <p className="text-3xl mb-3">🪡</p>
            <p className="text-stone-500 font-medium">No designs found</p>
            <button
              onClick={() => setShowUpload(true)}
              className="mt-4 text-sm text-rose-500 hover:text-rose-600"
            >
              Upload your first design →
            </button>
          </div>
        ) : (
          <div className="divide-y divide-stone-50">
            {filtered.map((d) => (
              <div key={d.id} className="flex items-center gap-4 px-5 py-3.5 hover:bg-stone-50/50 transition-colors">
                {/* Image */}
                <div className="w-12 h-12 rounded-xl overflow-hidden bg-rose-50 shrink-0">
                  <img src={d.image_url} alt={d.name} className="w-full h-full object-cover" />
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-stone-800 truncate">{d.name}</p>
                  <p className="text-xs text-stone-400">
                    #{d.code} · {(d.category as {name:string} | null)?.name ?? "—"}
                  </p>
                </div>

                {/* Tag toggles */}
                <div className="hidden md:flex items-center gap-1.5">
                  <button
                    onClick={() => toggleTag(d, "is_best_seller")}
                    title="Best seller"
                    className={cn(
                      "w-7 h-7 rounded-lg flex items-center justify-center transition-colors",
                      d.is_best_seller ? "bg-amber-100 text-amber-500" : "bg-stone-100 text-stone-300 hover:text-amber-400"
                    )}
                  >
                    <Star size={13} fill={d.is_best_seller ? "currentColor" : "none"} />
                  </button>
                  <button
                    onClick={() => toggleTag(d, "is_trending")}
                    title="Trending"
                    className={cn(
                      "w-7 h-7 rounded-lg flex items-center justify-center transition-colors",
                      d.is_trending ? "bg-violet-100 text-violet-500" : "bg-stone-100 text-stone-300 hover:text-violet-400"
                    )}
                  >
                    <TrendingUp size={13} />
                  </button>
                  <button
                    onClick={() => toggleTag(d, "is_new_arrival")}
                    title="New arrival"
                    className={cn(
                      "w-7 h-7 rounded-lg flex items-center justify-center transition-colors",
                      d.is_new_arrival ? "bg-emerald-100 text-emerald-500" : "bg-stone-100 text-stone-300 hover:text-emerald-400"
                    )}
                  >
                    <Sparkles size={13} />
                  </button>
                </div>

                {/* Visibility */}
                <button
                  onClick={() => toggleVisible(d)}
                  className={cn(
                    "flex items-center gap-1.5 text-xs font-medium px-2.5 py-1.5 rounded-lg transition-colors",
                    d.is_visible
                      ? "bg-emerald-50 text-emerald-600 hover:bg-emerald-100"
                      : "bg-stone-100 text-stone-400 hover:bg-stone-200"
                  )}
                >
                  {d.is_visible ? <Eye size={12} /> : <EyeOff size={12} />}
                  {d.is_visible ? "Visible" : "Hidden"}
                </button>

                {/* Delete */}
                <button
                  onClick={() => deleteDesign(d)}
                  disabled={deleting === d.id}
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-stone-300 hover:bg-red-50 hover:text-red-400 transition-colors disabled:opacity-40"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {showUpload && (
        <UploadDesignModal
          onClose={() => setShowUpload(false)}
          onSuccess={fetchDesigns}
        />
      )}
    </div>
  )
}
