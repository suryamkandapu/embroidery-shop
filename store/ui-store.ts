import { create } from "zustand"

interface UIState {
  isChatbotOpen: boolean
  openChatbot: () => void
  closeChatbot: () => void
  toggleChatbot: () => void
}

export const useUIStore = create<UIState>((set) => ({
  isChatbotOpen: false,
  openChatbot: () => set({ isChatbotOpen: true }),
  closeChatbot: () => set({ isChatbotOpen: false }),
  toggleChatbot: () => set((s) => ({ isChatbotOpen: !s.isChatbotOpen })),
}))
