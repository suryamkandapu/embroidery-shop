"use client"
import { motion } from "framer-motion"
import { Star } from "lucide-react"

const reviews = [
  {
    name: "Ananya R.",
    city: "Hyderabad",
    rating: 5,
    text: "The zari work on my bridal blouse was absolutely stunning. Exactly what I'd envisioned — the craftwork is so detailed and precise.",
    design: "Zari bridal blouse",
  },
  {
    name: "Priyanka M.",
    city: "Bangalore",
    rating: 5,
    text: "I loved how easy it was to enquire via WhatsApp. Shared the design code, and they replied within an hour with pricing. Blouse arrived in 5 days!",
    design: "Mirror work sleeves",
  },
  {
    name: "Divya S.",
    city: "Chennai",
    rating: 5,
    text: "Ordered a custom floral thread design for my sister's wedding. They matched the brief perfectly and the finishing quality is top-notch.",
    design: "Custom thread floral",
  },
  {
    name: "Sowmya K.",
    city: "Hyderabad",
    rating: 5,
    text: "Finally found someone who does cutwork properly! The back of my blouse turned out like a dream. Will definitely order again.",
    design: "Cutwork back design",
  },
]

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} size={12} fill="#f43f5e" className="text-rose-500" />
      ))}
    </div>
  )
}

export default function TestimonialsSection() {
  return (
    <section className="max-w-6xl mx-auto px-4 py-16">
      <div className="text-center mb-10">
        <p className="text-xs font-semibold uppercase tracking-widest text-rose-400 mb-2">
          Reviews
        </p>
        <h2 className="text-2xl md:text-3xl font-bold text-stone-900">
          What our clients say
        </h2>
        <p className="text-sm text-stone-400 mt-2">
          Every review is from a real blouse embroidery order
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {reviews.map((r, i) => (
          <motion.div
            key={r.name}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="bg-stone-50 rounded-2xl p-5 border border-stone-100"
          >
            <Stars count={r.rating} />
            <p className="text-sm text-stone-600 leading-relaxed mt-3 mb-4">
              "{r.text}"
            </p>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-stone-800">{r.name}</p>
                <p className="text-xs text-stone-400">{r.city}</p>
              </div>
              <span className="text-xs bg-rose-50 text-rose-500 px-2.5 py-1 rounded-full font-medium">
                {r.design}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
