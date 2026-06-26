import { create } from "zustand"

interface FilterState {
  activeCategory: string
  activeTag: "all" | "trending" | "best_seller" | "new_arrival"
  searchQuery: string
  setCategory: (category: string) => void
  setTag: (tag: FilterState["activeTag"]) => void
  setSearch: (query: string) => void
  reset: () => void
}

export const useFilterStore = create<FilterState>((set) => ({
  activeCategory: "all",
  activeTag: "all",
  searchQuery: "",
  setCategory: (category) => set({ activeCategory: category }),
  setTag: (tag) => set({ activeTag: tag }),
  setSearch: (query) => set({ searchQuery: query }),
  reset: () => set({ activeCategory: "all", activeTag: "all", searchQuery: "" }),
}))
