"use client"
import { useEffect, useState } from "react"
import { MessageCircle, X, Send, ChevronDown } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { useUIStore } from "@/store/ui-store"
import { getChatbotQAs } from "@/services/chatbot.service"
import type { ChatbotQA } from "@/types/chatbot"
import { cn } from "@/utils/cn"

interface Message {
  from: "bot" | "user"
  text: string
}

const GREETING = "Hi! 👋 I'm here to help. Pick a question below or type yours."

export default function ChatbotWidget() {
  const { isChatbotOpen, toggleChatbot, closeChatbot } = useUIStore()
  const [qas, setQas] = useState<ChatbotQA[]>([])
  const [messages, setMessages] = useState<Message[]>([{ from: "bot", text: GREETING }])
  const [input, setInput] = useState("")

  useEffect(() => {
    getChatbotQAs().then(setQas)
  }, [])

  const handleQuestion = (qa: ChatbotQA) => {
    setMessages((prev) => [
      ...prev,
      { from: "user", text: qa.question },
      { from: "bot", text: qa.answer },
    ])
  }

  const handleSubmit = () => {
    if (!input.trim()) return
    const q = input.trim()
    setInput("")
    const match = qas.find((qa) =>
      qa.question.toLowerCase().includes(q.toLowerCase())
    )
    setMessages((prev) => [
      ...prev,
      { from: "user", text: q },
      {
        from: "bot",
        text: match?.answer ?? "Great question! Please WhatsApp us directly and we'll get back to you shortly.",
      },
    ])
  }

  return (
    <>
      {/* Floating button */}
      <button
        onClick={toggleChatbot}
        className={cn(
          "fixed bottom-6 right-6 z-50",
          "w-14 h-14 rounded-full shadow-xl",
          "bg-rose-500 hover:bg-rose-600 text-white",
          "flex items-center justify-center transition-colors"
        )}
        aria-label="Open chat"
      >
        {isChatbotOpen ? <X size={22} /> : <MessageCircle size={22} />}
      </button>

      {/* Chat window */}
      <AnimatePresence>
        {isChatbotOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-24 right-6 z-50 w-80 bg-white rounded-2xl shadow-2xl border border-stone-100 flex flex-col overflow-hidden"
            style={{ maxHeight: "70vh" }}
          >
            {/* Header */}
            <div className="bg-rose-500 px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-lg">🧵</span>
                <div>
                  <p className="text-sm font-semibold text-white">Stitch & Shine</p>
                  <p className="text-xs text-rose-200 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block" />
                    Usually replies in hours
                  </p>
                </div>
              </div>
              <button onClick={closeChatbot} className="text-rose-200 hover:text-white">
                <ChevronDown size={18} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-2">
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={cn(
                    "max-w-[85%] px-3 py-2 rounded-2xl text-sm leading-relaxed",
                    m.from === "bot"
                      ? "bg-stone-100 text-stone-700 self-start rounded-tl-sm"
                      : "bg-rose-500 text-white self-end rounded-tr-sm"
                  )}
                >
                  {m.text}
                </div>
              ))}

              {/* Quick question chips */}
              {messages.length <= 2 && qas.length > 0 && (
                <div className="flex flex-col gap-1.5 mt-1">
                  {qas.slice(0, 5).map((qa) => (
                    <button
                      key={qa.id}
                      onClick={() => handleQuestion(qa)}
                      className="text-left text-xs text-rose-600 bg-rose-50 hover:bg-rose-100 px-3 py-2 rounded-xl border border-rose-100 transition-colors"
                    >
                      {qa.question}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Input */}
            <div className="border-t border-stone-100 p-3 flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
                placeholder="Type a question..."
                className="flex-1 text-sm bg-stone-50 border border-stone-200 rounded-xl px-3 py-2 focus:outline-none focus:border-rose-300"
              />
              <button
                onClick={handleSubmit}
                className="w-9 h-9 rounded-xl bg-rose-500 hover:bg-rose-600 text-white flex items-center justify-center transition-colors"
              >
                <Send size={14} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
