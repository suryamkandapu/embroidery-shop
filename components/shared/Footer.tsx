import Link from "next/link"
import { MessageCircle, Mail } from "lucide-react"
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp"

function InstagramIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
      <circle cx="12" cy="12" r="4"/>
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
    </svg>
  )
}

export default function Footer() {
  return (
    <footer className="bg-stone-900 text-stone-300 mt-auto">
      <div className="max-w-6xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="text-xl">🧵</span>
            <span className="font-semibold text-white">
              Stitch <span className="text-rose-400">&</span> Shine
            </span>
          </div>
          <p className="text-sm text-stone-400 leading-relaxed">
            Premium hand embroidery on sarees, suits, blouses & more.
            Every piece crafted to order since 2018.
          </p>
        </div>

        {/* Links */}
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-stone-500 mb-4">
            Pages
          </p>
          <div className="flex flex-col gap-2">
            {[
              { label: "Collections", href: "/gallery" },
              { label: "About us", href: "/about" },
            ].map((l) => (
              <Link
                key={l.label}
                href={l.href}
                className="text-sm hover:text-white transition-colors"
              >
                {l.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Contact */}
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-stone-500 mb-4">
            Get in touch
          </p>
          <div className="flex flex-col gap-3">
            <a
              href={buildGeneralWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm hover:text-emerald-400 transition-colors"
            >
              <MessageCircle size={15} />
              WhatsApp us
            </a>
            <a
              href="mailto:hello@stitchandshine.com"
              className="flex items-center gap-2 text-sm hover:text-white transition-colors"
            >
              <Mail size={15} />
              hello@stitchandshine.com
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm hover:text-pink-400 transition-colors"
            >
               <InstagramIcon />
              @stitchandshine
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-stone-800 py-4 text-center text-xs text-stone-600">
        © {new Date().getFullYear()} Stitch & Shine. All rights reserved.
      </div>
    </footer>
  )
}
