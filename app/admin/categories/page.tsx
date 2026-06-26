"use client"
import { useEffect, useState } from "react"
import { Plus, Trash2, GripVertical, Save } from "lucide-react"
import { toast } from "sonner"
import { createClient } from "@/lib/supabase/client"
import type { Category } from "@/types/category"
import { cn } from "@/utils/cn"

function slugify(str: string) {
  return str.toLowerCase().trim().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "")
}

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)
  const [newName, setNewName] = useState("")
  const [adding, setAdding] = useState(false)
  const [deletingId, setDeletingId] = useState<string | null>(null)

  const fetchCategories = async () => {
    const supabase = createClient()
    const { data } = await supabase
      .from("categories")
      .select("*")
      .order("sort_order", { ascending: true })
    setCategories(data ?? [])
    setLoading(false)
  }

  useEffect(() => { fetchCategories() }, [])

  const addCategory = async () => {
    if (!newName.trim()) return toast.error("Enter a category name")
    const slug = slugify(newName)
    const exists = categories.some((c) => c.slug === slug)
    if (exists) return toast.error("Category already exists")

    setAdding(true)
    const supabase = createClient()
    const { error } = await supabase.from("categories").insert({
      name: newName.trim(),
      slug,
      sort_order: categories.length,
    })
    if (error) { toast.error("Failed to add category"); setAdding(false); return }
    toast.success(`"${newName.trim()}" added`)
    setNewName("")
    fetchCategories()
    setAdding(false)
  }

  const deleteCategory = async (cat: Category) => {
    if (cat.slug === "all") return toast.error("Cannot delete the 'All' category")
    if (!confirm(`Delete "${cat.name}"? Designs in this category won't be deleted but will be uncategorised.`)) return
    setDeletingId(cat.id)
    const supabase = createClient()
    const { error } = await supabase.from("categories").delete().eq("id", cat.id)
    if (error) { toast.error("Failed to delete"); setDeletingId(null); return }
    toast.success(`"${cat.name}" deleted`)
    setCategories((prev) => prev.filter((c) => c.id !== cat.id))
    setDeletingId(null)
  }

  const updateName = async (cat: Category, newCatName: string) => {
    if (!newCatName.trim() || newCatName === cat.name) return
    const supabase = createClient()
    const { error } = await supabase
      .from("categories")
      .update({ name: newCatName.trim() })
      .eq("id", cat.id)
    if (error) return toast.error("Failed to update")
    toast.success("Category renamed")
    setCategories((prev) =>
      prev.map((c) => c.id === cat.id ? { ...c, name: newCatName.trim() } : c)
    )
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-stone-900">Categories</h1>
        <p className="text-sm text-stone-400 mt-0.5">
          Manage blouse embroidery style categories
        </p>
      </div>

      {/* Add new */}
      <div className="bg-white rounded-2xl border border-stone-100 p-5 mb-5">
        <p className="text-sm font-semibold text-stone-700 mb-3">Add new category</p>
        <div className="flex gap-3">
          <input
            type="text"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addCategory()}
            placeholder="e.g. Cutwork, Sequin work..."
            className="flex-1 px-4 py-2.5 text-sm border border-stone-200 rounded-xl focus:outline-none focus:border-rose-300"
          />
          <button
            onClick={addCategory}
            disabled={adding}
            className="flex items-center gap-2 bg-rose-500 hover:bg-rose-600 disabled:opacity-60 text-white text-sm font-semibold px-4 py-2.5 rounded-xl transition-colors"
          >
            <Plus size={14} />
            Add
          </button>
        </div>
        {newName && (
          <p className="text-xs text-stone-400 mt-2">
            Slug: <span className="font-mono text-stone-600">{slugify(newName)}</span>
          </p>
        )}
      </div>

      {/* List */}
      <div className="bg-white rounded-2xl border border-stone-100 overflow-hidden">
        <div className="px-5 py-3 border-b border-stone-50">
          <p className="text-xs font-semibold text-stone-400 uppercase tracking-widest">
            {categories.length} categories
          </p>
        </div>

        {loading ? (
          <div className="divide-y divide-stone-50">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="flex items-center gap-4 px-5 py-4 animate-pulse">
                <div className="h-4 bg-stone-100 rounded w-32" />
                <div className="h-3 bg-stone-100 rounded w-20 ml-auto" />
              </div>
            ))}
          </div>
        ) : (
          <div className="divide-y divide-stone-50">
            {categories.map((cat) => (
              <CategoryRow
                key={cat.id}
                cat={cat}
                onDelete={deleteCategory}
                onRename={updateName}
                deleting={deletingId === cat.id}
              />
            ))}
          </div>
        )}
      </div>

      <p className="text-xs text-stone-400 mt-4 px-1">
        💡 Categories appear as filter pills on the gallery page. The "All" category cannot be deleted.
      </p>
    </div>
  )
}

function CategoryRow({
  cat,
  onDelete,
  onRename,
  deleting,
}: {
  cat: Category
  onDelete: (cat: Category) => void
  onRename: (cat: Category, name: string) => void
  deleting: boolean
}) {
  const [editing, setEditing] = useState(false)
  const [name, setName] = useState(cat.name)

  const save = () => {
    onRename(cat, name)
    setEditing(false)
  }

  return (
    <div className="flex items-center gap-3 px-5 py-3.5 hover:bg-stone-50/50 group">
      <GripVertical size={14} className="text-stone-300 shrink-0" />

      <div className="flex-1 min-w-0">
        {editing ? (
          <input
            autoFocus
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && save()}
            onBlur={save}
            className="text-sm border border-rose-300 rounded-lg px-2 py-1 focus:outline-none w-full"
          />
        ) : (
          <button
            onClick={() => cat.slug !== "all" && setEditing(true)}
            className={cn(
              "text-sm font-medium text-stone-800 text-left",
              cat.slug !== "all" && "hover:text-rose-500 cursor-pointer"
            )}
          >
            {cat.name}
          </button>
        )}
        <p className="text-xs text-stone-400 font-mono mt-0.5">{cat.slug}</p>
      </div>

      {editing ? (
        <button onClick={save} className="text-emerald-500 hover:text-emerald-600">
          <Save size={14} />
        </button>
      ) : (
        <button
          onClick={() => onDelete(cat)}
          disabled={deleting || cat.slug === "all"}
          className="w-7 h-7 rounded-lg flex items-center justify-center text-stone-300 hover:bg-red-50 hover:text-red-400 transition-colors disabled:opacity-30 disabled:cursor-not-allowed opacity-0 group-hover:opacity-100"
        >
          <Trash2 size={13} />
        </button>
      )}
    </div>
  )
}
