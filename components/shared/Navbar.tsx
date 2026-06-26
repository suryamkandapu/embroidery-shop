"use client"
import Link from "next/link"
import { useState } from "react"
import { Menu, X, MessageCircle } from "lucide-react"
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp"
import { cn } from "@/utils/cn"

const navLinks = [
  { label: "Collections", href: "/#collections" },
  { label: "Gallery", href: "/gallery" },
  { label: "About", href: "/about" },
]

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-stone-100">
      <nav className="max-w-6xl mx-auto px-4 h-14 md:h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2" onClick={() => setMobileOpen(false)}>
          <span className="text-xl md:text-2xl">🧵</span>
          <span className="font-semibold text-stone-900 tracking-tight text-sm md:text-base">
            Stitch <span className="text-rose-500">&</span> Shine
          </span>
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((l) => (
            <Link
              key={l.label}
              href={l.href}
              className="text-sm text-stone-500 hover:text-stone-900 transition-colors"
            >
              {l.label}
            </Link>
          ))}
        </div>

        {/* Desktop WhatsApp CTA */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href={buildGeneralWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white text-sm font-medium px-4 py-2 rounded-full transition-colors"
          >
            <MessageCircle size={15} />
            WhatsApp us
          </a>
        </div>

        {/* Mobile right side */}
        <div className="flex md:hidden items-center gap-2">
          <a
            href={buildGeneralWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 bg-emerald-500 text-white text-xs font-medium px-3 py-1.5 rounded-full"
          >
            <MessageCircle size={12} />
            WhatsApp
          </a>
          <button
            className="p-1.5 text-stone-600 rounded-lg hover:bg-stone-50"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-stone-100 bg-white px-4 py-3 flex flex-col gap-1">
          {navLinks.map((l) => (
            <Link
              key={l.label}
              href={l.href}
              onClick={() => setMobileOpen(false)}
              className="text-sm text-stone-600 hover:text-stone-900 py-2.5 border-b border-stone-50 last:border-0"
            >
              {l.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  )
}
