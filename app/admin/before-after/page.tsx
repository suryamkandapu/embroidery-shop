"use client"
import { useEffect, useState } from "react"
import { Plus, Trash2, X } from "lucide-react"
import { toast } from "sonner"
import { createClient } from "@/lib/supabase/client"
import { uploadToCloudinary, deleteFromCloudinary } from "@/lib/cloudinary/upload"

type Pair = {
  id: string
  label: string
  before_url: string
  after_url: string
  before_public_id: string
  after_public_id: string
  is_active: boolean
}

function ImagePicker({ label, preview, onFile }: { label: string; preview: string | null; onFile: (f: File) => void }) {
  return (
    <div>
      <p className="text-xs font-semibold text-stone-600 mb-1.5">{label}</p>
      <label className="block cursor-pointer">
        <div className="aspect-square rounded-xl border-2 border-dashed border-stone-200 hover:border-rose-300 overflow-hidden bg-stone-50 flex items-center justify-center transition-colors">
          {preview
            ? <img src={preview} className="w-full h-full object-cover" alt={label} />
            : <div className="text-center text-stone-400 p-4">
                <div className="text-2xl mb-1">📷</div>
                <p className="text-xs">Click to upload</p>
              </div>
          }
        </div>
        <input type="file" accept="image/*" className="hidden" onChange={(e) => e.target.files?.[0] && onFile(e.target.files[0])} />
      </label>
    </div>
  )
}

export default function BeforeAfterAdminPage() {
  const [pairs, setPairs] = useState<Pair[]>([])
  const [loading, setLoading] = useState(true)
  const [showAdd, setShowAdd] = useState(false)
  const [label, setLabel] = useState("")
  const [beforeFile, setBeforeFile] = useState<File | null>(null)
  const [afterFile, setAfterFile] = useState<File | null>(null)
  const [beforePreview, setBeforePreview] = useState<string | null>(null)
  const [afterPreview, setAfterPreview] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)
  const [deletingId, setDeletingId] = useState<string | null>(null)

  const fetchPairs = async () => {
    const supabase = createClient()
    const { data } = await supabase.from("before_after").select("*").order("sort_order")
    setPairs(data ?? [])
    setLoading(false)
  }

  useEffect(() => { fetchPairs() }, [])

  const handleBeforeFile = (f: File) => { setBeforeFile(f); setBeforePreview(URL.createObjectURL(f)) }
  const handleAfterFile = (f: File) => { setAfterFile(f); setAfterPreview(URL.createObjectURL(f)) }

  const handleSave = async () => {
    if (!label.trim()) return toast.error("Enter a label")
    if (!beforeFile || !afterFile) return toast.error("Upload both before and after images")
    setSaving(true)
    try {
      const [b, a] = await Promise.all([
        uploadToCloudinary(beforeFile),
        uploadToCloudinary(afterFile),
      ])
      const supabase = createClient()
      const { error } = await supabase.from("before_after").insert({
        label: label.trim(),
        before_url: b.url,
        after_url: a.url,
        before_public_id: b.publicId,
        after_public_id: a.publicId,
        sort_order: pairs.length,
      })
      if (error) throw error
      toast.success("Pair added!")
      setShowAdd(false)
      setLabel(""); setBeforeFile(null); setAfterFile(null)
      setBeforePreview(null); setAfterPreview(null)
      fetchPairs()
    } catch (e) {
      console.error(e)
      toast.error("Failed to save")
    } finally {
      setSaving(false)
    }
  }

  const deletePair = async (pair: Pair) => {
    if (!confirm(`Delete "${pair.label}"?`)) return
    setDeletingId(pair.id)
    try {
      await Promise.all([
        deleteFromCloudinary(pair.before_public_id),
        deleteFromCloudinary(pair.after_public_id),
      ])
      const supabase = createClient()
      await supabase.from("before_after").delete().eq("id", pair.id)
      toast.success("Deleted")
      setPairs((prev) => prev.filter((p) => p.id !== pair.id))
    } catch {
      toast.error("Failed to delete")
    } finally {
      setDeletingId(null)
    }
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-stone-900">Before & After</h1>
          <p className="text-sm text-stone-400 mt-0.5">Upload transformation image pairs</p>
        </div>
        <button
          onClick={() => setShowAdd(true)}
          className="flex items-center gap-2 bg-rose-500 hover:bg-rose-600 text-white text-sm font-semibold px-4 py-2.5 rounded-xl transition-colors"
        >
          <Plus size={14} /> Add pair
        </button>
      </div>

      {/* Add form */}
      {showAdd && (
        <div className="bg-white rounded-2xl border border-rose-100 shadow-sm p-5 mb-5">
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm font-bold text-stone-800">New before & after pair</p>
            <button onClick={() => setShowAdd(false)}><X size={16} className="text-stone-400" /></button>
          </div>
          <div className="flex flex-col gap-4">
            <div>
              <label className="text-xs font-semibold text-stone-600 mb-1.5 block">Label</label>
              <input
                type="text"
                value={label}
                onChange={(e) => setLabel(e.target.value)}
                placeholder="e.g. Zari border work"
                className="w-full px-4 py-2.5 text-sm border border-stone-200 rounded-xl focus:outline-none focus:border-rose-300"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <ImagePicker label="Before (plain fabric)" preview={beforePreview} onFile={handleBeforeFile} />
              <ImagePicker label="After (embroidered)" preview={afterPreview} onFile={handleAfterFile} />
            </div>
            <div className="flex gap-3 justify-end">
              <button onClick={() => setShowAdd(false)} className="text-sm text-stone-500 border border-stone-200 px-4 py-2 rounded-xl hover:bg-stone-50">Cancel</button>
              <button
                onClick={handleSave}
                disabled={saving}
                className="flex items-center gap-2 bg-rose-500 hover:bg-rose-600 disabled:opacity-60 text-white text-sm font-semibold px-4 py-2 rounded-xl"
              >
                {saving ? "Uploading..." : "Save pair"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* List */}
      <div className="bg-white rounded-2xl border border-stone-100 overflow-hidden">
        {loading ? (
          <div className="p-8 text-center text-stone-400 text-sm">Loading...</div>
        ) : pairs.length === 0 ? (
          <div className="py-16 text-center">
            <p className="text-3xl mb-3">🖼️</p>
            <p className="text-stone-500 text-sm">No pairs yet</p>
            <button onClick={() => setShowAdd(true)} className="mt-3 text-sm text-rose-500 hover:text-rose-600">Add your first pair →</button>
          </div>
        ) : (
          <div className="divide-y divide-stone-50">
            {pairs.map((pair) => (
              <div key={pair.id} className="flex items-center gap-4 px-5 py-4 hover:bg-stone-50/50">
                <div className="flex gap-2 shrink-0">
                  <img src={pair.before_url} className="w-12 h-12 rounded-lg object-cover border border-stone-100" alt="before" />
                  <img src={pair.after_url} className="w-12 h-12 rounded-lg object-cover border border-rose-100" alt="after" />
                </div>
                <p className="flex-1 text-sm font-medium text-stone-700">{pair.label}</p>
                <button
                  onClick={() => deletePair(pair)}
                  disabled={deletingId === pair.id}
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-stone-300 hover:bg-red-50 hover:text-red-400 transition-colors disabled:opacity-40"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}