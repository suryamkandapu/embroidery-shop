"use client"
import { useState, useRef } from "react"
import { X, Upload, ImageIcon } from "lucide-react"
import { toast } from "sonner"
import { createClient } from "@/lib/supabase/client"
import { uploadToCloudinary } from "@/lib/cloudinary/upload"
import { useCategories } from "@/hooks/useCategories"
import { cn } from "@/utils/cn"

interface Props {
  onClose: () => void
  onSuccess: () => void
}

export default function UploadDesignModal({ onClose, onSuccess }: Props) {
  const { categories } = useCategories()
  const fileRef = useRef<HTMLInputElement>(null)
  const [preview, setPreview] = useState<string | null>(null)
  const [file, setFile] = useState<File | null>(null)
  const [loading, setLoading] = useState(false)
  const [codeError, setCodeError] = useState("")
  const [form, setForm] = useState({
    name: "",
    code: "",
    description: "",
    category_id: "",
    is_trending: false,
    is_best_seller: false,
    is_new_arrival: false,
  })

  const handleFile = (f: File) => {
    setFile(f)
    setPreview(URL.createObjectURL(f))
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    const f = e.dataTransfer.files[0]
    if (f?.type.startsWith("image/")) handleFile(f)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!file) return toast.error("Please select an image")
    if (!form.name || !form.code || !form.category_id)
      return toast.error("Name, code and category are required")
    if (codeError) return toast.error("Fix the design code before uploading")

    setLoading(true)
    try {
      const { url, publicId } = await uploadToCloudinary(file)
      const supabase = createClient()
      const { error } = await supabase.from("designs").insert({
        name: form.name.trim(),
        code: form.code.trim().toUpperCase(),
        description: form.description.trim() || null,
        category_id: form.category_id,
        image_url: url,
        cloudinary_public_id: publicId,
        is_visible: true,
        is_trending: form.is_trending,
        is_best_seller: form.is_best_seller,
        is_new_arrival: form.is_new_arrival,
      })
      if (error) throw error
      toast.success("Design uploaded successfully!")
      onSuccess()
      onClose()
    } catch (err) {
      console.error(err)
      toast.error("Upload failed. Please try again.")
    } finally {
      setLoading(false)
    }
  }
  const checkCode = async (code: string) => {
  if (!code.trim()) return
  const supabase = createClient()
  const { data } = await supabase
    .from("designs")
    .select("id")
    .eq("code", code.trim().toUpperCase())
    .single()
  if (data) {
    setCodeError("This code is already used by another design")
  } else {
    setCodeError("")
  }
}


      
      


  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl w-full max-w-lg shadow-2xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-stone-100">
          <h2 className="text-base font-bold text-stone-900">Upload new design</h2>
          <button onClick={onClose} className="text-stone-400 hover:text-stone-600">
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="px-6 py-5 flex flex-col gap-5">
          {/* Image drop zone */}
          <div
            onDrop={handleDrop}
            onDragOver={(e) => e.preventDefault()}
            onClick={() => fileRef.current?.click()}
            className={cn(
              "border-2 border-dashed rounded-2xl cursor-pointer transition-colors",
              preview ? "border-rose-200" : "border-stone-200 hover:border-rose-300"
            )}
          >
            {preview ? (
              <div className="relative aspect-square rounded-xl overflow-hidden">
                <img src={preview} alt="Preview" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                  <p className="text-white text-sm font-medium">Click to change</p>
                </div>
              </div>
            ) : (
              <div className="py-10 flex flex-col items-center gap-3 text-stone-400">
                <div className="w-12 h-12 rounded-2xl bg-stone-50 flex items-center justify-center">
                  <ImageIcon size={22} />
                </div>
                <div className="text-center">
                  <p className="text-sm font-medium text-stone-600">Drop image here or click to upload</p>
                  <p className="text-xs mt-1">JPG, PNG, WEBP · Max 10MB</p>
                </div>
              </div>
            )}
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
            />
          </div>

          {/* Name */}
          <div>
            <label className="text-xs font-semibold text-stone-600 mb-1.5 block">
              Design name <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              placeholder="e.g. Zari bridal blouse"
              className="w-full px-4 py-2.5 text-sm border border-stone-200 rounded-xl focus:outline-none focus:border-rose-300"
            />
          </div>

          {/* Code + Category row */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold text-stone-600 mb-1.5 block">
                Design code <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                required
                value={form.code}
                onChange={(e) => {
                  setForm((f) => ({ ...f, code: e.target.value }))
                  setCodeError("") // clear error while typing
                }}
                onBlur={(e) => checkCode(e.target.value)}
                placeholder="e.g. BLB001"
                className={cn(
                  "w-full px-4 py-2.5 text-sm border rounded-xl focus:outline-none uppercase",
                  codeError
                    ? "border-red-300 focus:border-red-400 bg-red-50"
                    : "border-stone-200 focus:border-rose-300"
                )}
              />
              {codeError && (
                <p className="text-xs text-red-500 mt-1 flex items-center gap-1">
                  ⚠ {codeError}
                </p>
              )}
</div>
            <div>
              <label className="text-xs font-semibold text-stone-600 mb-1.5 block">
                Category <span className="text-rose-500">*</span>
              </label>
              <select
                required
                value={form.category_id}
                onChange={(e) => setForm((f) => ({ ...f, category_id: e.target.value }))}
                className="w-full px-4 py-2.5 text-sm border border-stone-200 rounded-xl focus:outline-none focus:border-rose-300 bg-white"
              >
                <option value="">Select...</option>
                {categories.filter(c => c.slug !== "all").map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="text-xs font-semibold text-stone-600 mb-1.5 block">
              Description <span className="text-stone-400 font-normal">(optional)</span>
            </label>
            <textarea
              rows={2}
              value={form.description}
              onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
              placeholder="Brief description of the embroidery style..."
              className="w-full px-4 py-2.5 text-sm border border-stone-200 rounded-xl focus:outline-none focus:border-rose-300 resize-none"
            />
          </div>

          {/* Tags */}
          <div>
            <label className="text-xs font-semibold text-stone-600 mb-2 block">Tags</label>
            <div className="flex flex-wrap gap-2">
              {([
                { key: "is_best_seller", label: "Best seller" },
                { key: "is_trending", label: "Trending" },
                { key: "is_new_arrival", label: "New arrival" },
              ] as const).map(({ key, label }) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setForm((f) => ({ ...f, [key]: !f[key] }))}
                  className={cn(
                    "text-xs font-medium px-3 py-1.5 rounded-full border transition-all",
                    form[key]
                      ? "bg-rose-500 text-white border-rose-500"
                      : "bg-white text-stone-500 border-stone-200 hover:border-rose-300"
                  )}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 text-sm text-stone-500 border border-stone-200 py-2.5 rounded-xl hover:bg-stone-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 flex items-center justify-center gap-2 bg-rose-500 hover:bg-rose-600 disabled:opacity-60 text-white text-sm font-semibold py-2.5 rounded-xl transition-colors"
            >
              <Upload size={14} />
              {loading ? "Uploading..." : "Upload design"}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
