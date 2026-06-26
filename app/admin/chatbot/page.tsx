"use client"
import { useEffect, useState } from "react"
import { Plus, Trash2, Save, X, GripVertical, ToggleLeft, ToggleRight } from "lucide-react"
import { toast } from "sonner"
import { createClient } from "@/lib/supabase/client"
import type { ChatbotQA } from "@/types/chatbot"
import { cn } from "@/utils/cn"

export default function AdminChatbotPage() {
  const [qas, setQas] = useState<ChatbotQA[]>([])
  const [loading, setLoading] = useState(true)
  const [showAdd, setShowAdd] = useState(false)
  const [newQ, setNewQ] = useState("")
  const [newA, setNewA] = useState("")
  const [adding, setAdding] = useState(false)

  const fetchQAs = async () => {
    const supabase = createClient()
    const { data } = await supabase
      .from("chatbot_qa")
      .select("*")
      .order("sort_order", { ascending: true })
    setQas(data ?? [])
    setLoading(false)
  }

  useEffect(() => { fetchQAs() }, [])

  const addQA = async () => {
    if (!newQ.trim() || !newA.trim()) return toast.error("Both question and answer are required")
    setAdding(true)
    const supabase = createClient()
    const { error } = await supabase.from("chatbot_qa").insert({
      question: newQ.trim(),
      answer: newA.trim(),
      sort_order: qas.length,
      is_active: true,
    })
    if (error) { toast.error("Failed to add"); setAdding(false); return }
    toast.success("Q&A added")
    setNewQ("")
    setNewA("")
    setShowAdd(false)
    fetchQAs()
    setAdding(false)
  }

  const toggleActive = async (qa: ChatbotQA) => {
    const supabase = createClient()
    await supabase.from("chatbot_qa").update({ is_active: !qa.is_active }).eq("id", qa.id)
    setQas((prev) => prev.map((q) => q.id === qa.id ? { ...q, is_active: !q.is_active } : q))
  }

  const deleteQA = async (qa: ChatbotQA) => {
    if (!confirm(`Delete this Q&A?`)) return
    const supabase = createClient()
    await supabase.from("chatbot_qa").delete().eq("id", qa.id)
    toast.success("Deleted")
    setQas((prev) => prev.filter((q) => q.id !== qa.id))
  }

  const updateQA = async (qa: ChatbotQA, field: "question" | "answer", value: string) => {
    if (!value.trim() || value === qa[field]) return
    const supabase = createClient()
    const { error } = await supabase
      .from("chatbot_qa")
      .update({ [field]: value.trim() })
      .eq("id", qa.id)
    if (error) return toast.error("Failed to save")
    toast.success("Saved")
    setQas((prev) => prev.map((q) => q.id === qa.id ? { ...q, [field]: value.trim() } : q))
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-stone-900">Chatbot Q&A</h1>
          <p className="text-sm text-stone-400 mt-0.5">
            Manage the predefined questions visitors see in the chat widget
          </p>
        </div>
        <button
          onClick={() => setShowAdd(true)}
          className="flex items-center gap-2 bg-rose-500 hover:bg-rose-600 text-white text-sm font-semibold px-4 py-2.5 rounded-xl transition-colors"
        >
          <Plus size={14} />
          Add Q&A
        </button>
      </div>

      {/* Add form */}
      {showAdd && (
        <div className="bg-white rounded-2xl border border-rose-100 shadow-sm p-5 mb-5">
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm font-bold text-stone-800">New Q&A</p>
            <button onClick={() => setShowAdd(false)} className="text-stone-400 hover:text-stone-600">
              <X size={16} />
            </button>
          </div>
          <div className="flex flex-col gap-3">
            <div>
              <label className="text-xs font-semibold text-stone-600 mb-1.5 block">Question</label>
              <input
                type="text"
                value={newQ}
                onChange={(e) => setNewQ(e.target.value)}
                placeholder="e.g. What is your pricing?"
                className="w-full px-4 py-2.5 text-sm border border-stone-200 rounded-xl focus:outline-none focus:border-rose-300"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-stone-600 mb-1.5 block">Answer</label>
              <textarea
                rows={3}
                value={newA}
                onChange={(e) => setNewA(e.target.value)}
                placeholder="e.g. Pricing depends on the design complexity..."
                className="w-full px-4 py-2.5 text-sm border border-stone-200 rounded-xl focus:outline-none focus:border-rose-300 resize-none"
              />
            </div>
            <div className="flex gap-3 justify-end">
              <button
                onClick={() => { setShowAdd(false); setNewQ(""); setNewA("") }}
                className="text-sm text-stone-500 border border-stone-200 px-4 py-2 rounded-xl hover:bg-stone-50"
              >
                Cancel
              </button>
              <button
                onClick={addQA}
                disabled={adding}
                className="flex items-center gap-2 bg-rose-500 hover:bg-rose-600 disabled:opacity-60 text-white text-sm font-semibold px-4 py-2 rounded-xl"
              >
                <Save size={13} />
                {adding ? "Saving..." : "Save Q&A"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* List */}
      <div className="bg-white rounded-2xl border border-stone-100 overflow-hidden">
        {loading ? (
          <div className="divide-y divide-stone-50">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="p-5 animate-pulse flex flex-col gap-2">
                <div className="h-3.5 bg-stone-100 rounded w-48" />
                <div className="h-3 bg-stone-100 rounded w-full" />
                <div className="h-3 bg-stone-100 rounded w-3/4" />
              </div>
            ))}
          </div>
        ) : qas.length === 0 ? (
          <div className="py-16 text-center">
            <p className="text-3xl mb-3">💬</p>
            <p className="text-stone-500 text-sm">No Q&As yet</p>
            <button
              onClick={() => setShowAdd(true)}
              className="mt-3 text-sm text-rose-500 hover:text-rose-600"
            >
              Add your first question →
            </button>
          </div>
        ) : (
          <div className="divide-y divide-stone-50">
            {qas.map((qa) => (
              <QARow
                key={qa.id}
                qa={qa}
                onToggle={toggleActive}
                onDelete={deleteQA}
                onUpdate={updateQA}
              />
            ))}
          </div>
        )}
      </div>

      <p className="text-xs text-stone-400 mt-4 px-1">
        💡 Active Q&As appear as quick-tap chips in the chat widget. Toggle to hide without deleting.
      </p>
    </div>
  )
}

function QARow({
  qa,
  onToggle,
  onDelete,
  onUpdate,
}: {
  qa: ChatbotQA
  onToggle: (qa: ChatbotQA) => void
  onDelete: (qa: ChatbotQA) => void
  onUpdate: (qa: ChatbotQA, field: "question" | "answer", value: string) => void
}) {
  const [editQ, setEditQ] = useState(qa.question)
  const [editA, setEditA] = useState(qa.answer)

  return (
    <div className={cn("p-5 group", !qa.is_active && "opacity-50")}>
      <div className="flex items-start gap-3">
        <GripVertical size={14} className="text-stone-300 mt-1 shrink-0" />
        <div className="flex-1 min-w-0">
          {/* Question */}
          <input
            value={editQ}
            onChange={(e) => setEditQ(e.target.value)}
            onBlur={() => onUpdate(qa, "question", editQ)}
            className="w-full text-sm font-semibold text-stone-800 bg-transparent border-b border-transparent hover:border-stone-200 focus:border-rose-300 focus:outline-none py-0.5 mb-2"
          />
          {/* Answer */}
          <textarea
            value={editA}
            onChange={(e) => setEditA(e.target.value)}
            onBlur={() => onUpdate(qa, "answer", editA)}
            rows={2}
            className="w-full text-sm text-stone-500 bg-transparent border-b border-transparent hover:border-stone-200 focus:border-rose-300 focus:outline-none resize-none leading-relaxed"
          />
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => onToggle(qa)}
            title={qa.is_active ? "Deactivate" : "Activate"}
            className={cn(
              "transition-colors",
              qa.is_active ? "text-emerald-500 hover:text-emerald-600" : "text-stone-300 hover:text-stone-400"
            )}
          >
            {qa.is_active ? <ToggleRight size={20} /> : <ToggleLeft size={20} />}
          </button>
          <button
            onClick={() => onDelete(qa)}
            className="text-stone-300 hover:text-red-400 transition-colors opacity-0 group-hover:opacity-100"
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>
    </div>
  )
}
