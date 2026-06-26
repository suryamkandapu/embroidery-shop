"use client"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import {
  LayoutDashboard,
  Images,
  Tag,
  MessageSquare,
  LogOut,
  ExternalLink,
  SplitSquareHorizontal,  // ← add this
} from "lucide-react"
import { cn } from "@/utils/cn"
import { createClient } from "@/lib/supabase/client"

const navItems = [
  { label: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
  { label: "Designs", href: "/admin/designs", icon: Images },
  { label: "Categories", href: "/admin/categories", icon: Tag },
  { label: "Chatbot Q&A", href: "/admin/chatbot", icon: MessageSquare },
  { label: "Before & After", href: "/admin/before-after", icon: SplitSquareHorizontal  },
]

export default function AdminSidebar({ userEmail }: { userEmail: string }) {
  const pathname = usePathname()
  const router = useRouter()

  const handleLogout = async () => {
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push("/admin/login")
    router.refresh()
  }

  return (
    <aside className="w-56 shrink-0 bg-white border-r border-stone-100 min-h-screen flex flex-col">
      {/* Brand */}
      <div className="px-5 py-5 border-b border-stone-100">
        <div className="flex items-center gap-2">
          <span className="text-xl">🧵</span>
          <div>
            <p className="text-sm font-bold text-stone-900">Stitch & Shine</p>
            <p className="text-[10px] text-stone-400">Admin panel</p>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 flex flex-col gap-1">
        {navItems.map(({ label, href, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className={cn(
              "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all",
              pathname.startsWith(href)
                ? "bg-rose-50 text-rose-600"
                : "text-stone-500 hover:bg-stone-50 hover:text-stone-900"
            )}
          >
            <Icon size={16} />
            {label}
          </Link>
        ))}
      </nav>

      {/* Bottom */}
      <div className="px-3 py-4 border-t border-stone-100 flex flex-col gap-2">
        <Link
          href="/"
          target="_blank"
          className="flex items-center gap-2 px-3 py-2 text-xs text-stone-400 hover:text-stone-600 rounded-lg transition-colors"
        >
          <ExternalLink size={13} />
          View website
        </Link>
        <div className="px-3 py-2">
          <p className="text-xs text-stone-400 truncate">{userEmail}</p>
        </div>
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 px-3 py-2 text-xs text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors w-full text-left"
        >
          <LogOut size={13} />
          Sign out
        </button>
      </div>
    </aside>
  )
}
