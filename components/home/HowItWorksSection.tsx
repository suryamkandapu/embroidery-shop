"use client"
import { motion } from "framer-motion"
import { Search, MessageCircle, Package } from "lucide-react"

const steps = [
  {
    icon: Search,
    step: "01",
    title: "Browse & pick a design",
    desc: "Explore our gallery of blouse embroidery designs — filter by style or occasion.",
    color: "bg-rose-50 text-rose-500",
  },
  {
    icon: MessageCircle,
    step: "02",
    title: "WhatsApp your enquiry",
    desc: "Tap 'Enquire on WhatsApp' — the design name and code are pre-filled. Just send.",
    color: "bg-violet-50 text-violet-500",
  },
  {
    icon: Package,
    step: "03",
    title: "Receive your blouse",
    desc: "We hand-embroider and deliver. Every piece is quality-checked before dispatch.",
    color: "bg-emerald-50 text-emerald-500",
  },
]

export default function HowItWorksSection() {
  return (
    <section className="bg-stone-50 py-12 md:py-16">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-8 md:mb-12">
          <p className="text-xs font-semibold uppercase tracking-widest text-rose-400 mb-2">Process</p>
          <h2 className="text-2xl md:text-3xl font-bold text-stone-900">How it works</h2>
          <p className="text-sm text-stone-400 mt-2">Three simple steps to your dream blouse</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          {steps.map((s, i) => {
            const Icon = s.icon
            return (
              <motion.div
                key={s.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="bg-white rounded-2xl p-5 md:p-6 border border-stone-100 shadow-sm flex md:flex-col items-start md:items-center md:text-center gap-4 md:gap-0"
              >
                <div className={`w-12 h-12 rounded-2xl ${s.color} flex items-center justify-center shrink-0 md:mb-4`}>
                  <Icon size={22} />
                </div>
                <div>
                  <span className="text-xs font-bold text-stone-300 tracking-widest block mb-1">{s.step}</span>
                  <h3 className="text-sm md:text-base font-bold text-stone-800 mb-1.5">{s.title}</h3>
                  <p className="text-xs md:text-sm text-stone-400 leading-relaxed">{s.desc}</p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
