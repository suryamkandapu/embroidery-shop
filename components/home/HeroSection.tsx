"use client"
import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight, MessageCircle, Star } from "lucide-react"
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp"
import Image from "next/image"

const stats = [
  { value: "1,200+", label: "Blouses crafted" },
  { value: "4.9★", label: "Avg. rating" },
  { value: "100%", label: "Custom orders" },
  { value: "5 days", label: "Avg. delivery" },
]

export default function HeroSection() {
  return (
    <section className="relative bg-rose-50 overflow-hidden">
      <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-rose-100/60 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-16 -left-16 w-72 h-72 rounded-full bg-amber-100/50 blur-3xl pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-4 py-12 md:py-24 grid md:grid-cols-2 gap-8 md:gap-12 items-center">
        {/* Text */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col gap-4 md:gap-6 text-center md:text-left"
        >
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-rose-500 bg-rose-100 px-3 py-1.5 rounded-full w-fit mx-auto md:mx-0">
            <Star size={11} fill="currentColor" />
            Premium blouse embroidery · Hyderabad
          </span>

          <h1 className="text-3xl md:text-5xl font-bold text-stone-900 leading-tight">
            Every blouse, a{" "}
            <span className="text-rose-500 italic">work of art.</span>
          </h1>

          <p className="text-sm md:text-base text-stone-500 leading-relaxed max-w-md mx-auto md:mx-0">
            Handcrafted embroidery on blouses — zari, mirror work, thread florals,
            cutwork and more. Each piece is made to order, just for you.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 pt-1 justify-center md:justify-start">
            <Link
              href="/gallery"
              className="inline-flex items-center justify-center gap-2 bg-stone-900 hover:bg-stone-800 text-white text-sm font-medium px-6 py-3 rounded-full transition-colors"
            >
              Browse designs <ArrowRight size={15} />
            </Link>
            <a
              href={buildGeneralWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white text-sm font-medium px-6 py-3 rounded-full transition-colors"
            >
              <MessageCircle size={15} />
              WhatsApp us
            </a>
          </div>
        </motion.div>

        {/* Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="relative order-first md:order-last"
        >
          <div className="relative aspect-[4/3] md:aspect-[4/5] rounded-2xl md:rounded-3xl overflow-hidden shadow-xl shadow-rose-200/50">
  <Image
    src="/images/hero-blouse.jpg"
    alt="Designer embroidery blouse"
    fill
    priority
    className="object-cover"
  />
</div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="absolute -bottom-3 -left-3 md:-bottom-4 md:-left-4 bg-white rounded-xl md:rounded-2xl shadow-xl px-3 py-2 md:px-4 md:py-3 flex items-center gap-2 md:gap-3"
          >
            <div className="w-8 h-8 md:w-10 md:h-10 rounded-lg md:rounded-xl bg-rose-50 flex items-center justify-center text-lg md:text-xl">🪡</div>
            <div>
              <p className="text-xs font-semibold text-stone-800">Handcrafted</p>
              <p className="text-[10px] md:text-xs text-stone-400">No mass production, ever</p>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Stats bar */}
      <div className="relative border-t border-rose-100 bg-white/70 backdrop-blur">
        <div className="max-w-6xl mx-auto px-4 py-3 md:py-4 grid grid-cols-4 gap-2 md:gap-4">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <p className="text-sm md:text-lg font-bold text-stone-900">{s.value}</p>
              <p className="text-[10px] md:text-xs text-stone-400 mt-0.5">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
