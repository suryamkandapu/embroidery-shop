import { createClient } from "@/lib/supabase/client"
import type { ChatbotQA } from "@/types/chatbot"

export async function getChatbotQAs(): Promise<ChatbotQA[]> {
  const supabase = createClient()
  const { data, error } = await supabase
    .from("chatbot_qa")
    .select("*")
    .eq("is_active", true)
    .order("sort_order", { ascending: true })

  if (error) throw error
  return data ?? []
}
