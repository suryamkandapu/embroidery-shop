"use client"
import { motion } from "framer-motion"
import { MessageCircle, Mail, MapPin, Clock, Star, Heart, Award } from "lucide-react"
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp"

const values = [
  { icon: Heart,  title: "Made with love",    desc: "Every blouse is hand-embroidered with care. No shortcuts, no mass production — ever.", color: "bg-rose-50 text-rose-500" },
  { icon: Award,  title: "Premium quality",   desc: "We use only the finest threads, zari, and materials sourced from trusted suppliers.", color: "bg-amber-50 text-amber-500" },
  { icon: Star,   title: "Custom to you",     desc: "Share your fabric, occasion, and idea — we craft a design that's uniquely yours.", color: "bg-violet-50 text-violet-500" },
]

const faqs = [
  { q: "Do you work on customer-supplied fabric?",  a: "Yes! You can bring or courier your fabric to us and we'll embroider it exactly as you want." },
  { q: "What is the minimum order?",                a: "We accept single piece orders. No minimum quantity required." },
  { q: "Do you accept bulk/wholesale orders?",       a: "Yes, we offer special pricing for bulk orders. WhatsApp us to discuss." },
  { q: "How do I track my order?",                  a: "We keep you updated over WhatsApp at every stage — from start to dispatch." },
]

function InstagramIcon({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  )
}

export default function AboutPageClient() {
  return (
    <main>
      {/* Hero */}
      <section className="bg-rose-50 py-12 md:py-24">
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-10 md:gap-12 items-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="text-xs font-semibold uppercase tracking-widest text-rose-400">Our story</span>
            <h1 className="text-3xl md:text-4xl font-bold text-stone-900 mt-2 mb-4 leading-tight">
              Hyderabad's home for{" "}
              <span className="text-rose-500 italic">blouse embroidery</span>
            </h1>
            <p className="text-stone-500 leading-relaxed mb-4 text-sm md:text-base">
              We started Stitch & Shine in 2018 with a simple belief — every woman deserves a blouse that feels as beautiful as it looks. What began as a small studio in Hyderabad has grown into a trusted name for hand embroidery across India.
            </p>
            <p className="text-stone-500 leading-relaxed text-sm md:text-base">
              From intricate zari bridal work to delicate thread florals, each piece leaves our hands only when it meets our own high standards.
            </p>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, delay: 0.15 }} className="grid grid-cols-2 gap-3">
            {[
              { value: "2018",   label: "Established" },
              { value: "1,200+", label: "Blouses crafted" },
              { value: "4.9★",   label: "Avg. rating" },
              { value: "100%",   label: "Custom orders" },
            ].map((s) => (
              <div key={s.label} className="bg-white rounded-2xl p-4 md:p-5 text-center border border-rose-100 shadow-sm">
                <p className="text-xl md:text-2xl font-bold text-stone-900">{s.value}</p>
                <p className="text-xs text-stone-400 mt-1">{s.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="max-w-6xl mx-auto px-4 py-12 md:py-16">
        <div className="text-center mb-8 md:mb-10">
          <p className="text-xs font-semibold uppercase tracking-widest text-rose-400 mb-2">What we stand for</p>
          <h2 className="text-2xl md:text-3xl font-bold text-stone-900">Our values</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-4 md:gap-6">
          {values.map((v, i) => {
            const Icon = v.icon
            return (
              <motion.div key={v.title} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="bg-white rounded-2xl p-5 md:p-6 border border-stone-100 shadow-sm flex md:flex-col items-start md:items-center md:text-center gap-4 md:gap-0"
              >
                <div className={`w-12 h-12 rounded-2xl ${v.color} flex items-center justify-center shrink-0 md:mb-4`}>
                  <Icon size={22} />
                </div>
                <div>
                  <h3 className="text-sm md:text-base font-bold text-stone-800 mb-1.5">{v.title}</h3>
                  <p className="text-xs md:text-sm text-stone-400 leading-relaxed">{v.desc}</p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </section>

      {/* Contact + Map */}
      <section className="bg-stone-50 py-12 md:py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-8 md:mb-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-rose-400 mb-2">Find us</p>
            <h2 className="text-2xl md:text-3xl font-bold text-stone-900">Visit or get in touch</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6 md:gap-8 items-start">
            {/* Contact cards */}
            <div className="flex flex-col gap-3 md:gap-4">
              {[
                {
                  href: buildGeneralWhatsAppUrl(),
                  icon: <MessageCircle size={20} />,
                  color: "bg-emerald-50 text-emerald-500 group-hover:bg-emerald-500 group-hover:text-white",
                  border: "hover:border-emerald-200",
                  title: "WhatsApp",
                  sub: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ? `+${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER}` : "Chat with us",
                  cta: "Tap to open chat →",
                  ctaColor: "text-emerald-500",
                },
                {
                  href: "mailto:hello@stitchandshine.com",
                  icon: <Mail size={20} />,
                  color: "bg-rose-50 text-rose-500 group-hover:bg-rose-500 group-hover:text-white",
                  border: "hover:border-rose-200",
                  title: "Email",
                  sub: "hello@stitchandshine.com",
                  cta: "We reply within 24 hours",
                  ctaColor: "text-rose-400",
                },
                {
                  href: "https://instagram.com/stitchandshine",
                  icon: <InstagramIcon size={20} />,
                  color: "bg-pink-50 text-pink-500 group-hover:bg-pink-500 group-hover:text-white",
                  border: "hover:border-pink-200",
                  title: "Instagram",
                  sub: "@stitchandshine",
                  cta: "See our latest work",
                  ctaColor: "text-pink-400",
                },
              ].map((c) => (
                <a key={c.title} href={c.href} target={c.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer"
                  className={`flex items-center gap-4 bg-white rounded-2xl p-4 border border-stone-100 ${c.border} hover:shadow-sm transition-all group`}
                >
                  <div className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 transition-colors ${c.color}`}>
                    {c.icon}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-stone-800">{c.title}</p>
                    <p className="text-xs text-stone-400 mt-0.5">{c.sub}</p>
                    <p className={`text-xs mt-1 ${c.ctaColor}`}>{c.cta}</p>
                  </div>
                </a>
              ))}

              <div className="flex items-start gap-4 bg-white rounded-2xl p-4 border border-stone-100">
                <div className="w-11 h-11 rounded-2xl bg-amber-50 text-amber-500 flex items-center justify-center shrink-0"><MapPin size={20} /></div>
                <div>
                  <p className="text-sm font-semibold text-stone-800">Studio address</p>
                  <p className="text-xs text-stone-400 mt-0.5 leading-relaxed">123, Embroidery Lane,<br />Banjara Hills, Hyderabad,<br />Telangana — 500034</p>
                </div>
              </div>

              <div className="flex items-start gap-4 bg-white rounded-2xl p-4 border border-stone-100">
                <div className="w-11 h-11 rounded-2xl bg-violet-50 text-violet-500 flex items-center justify-center shrink-0"><Clock size={20} /></div>
                <div>
                  <p className="text-sm font-semibold text-stone-800">Working hours</p>
                  <div className="text-xs text-stone-400 mt-1 space-y-0.5">
                    <p>Mon – Sat: 10:00 AM – 7:00 PM</p>
                    <p>Sunday: Closed</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Map */}
            <div className="flex flex-col gap-3">
              <div className="rounded-2xl overflow-hidden border border-stone-100 shadow-sm">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.1234567890123!2d78.4421!3d17.4156!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTfCsDI0JzU2LjIiTiA3OMKwMjYnMzEuNiJF!5e0!3m2!1sen!2sin!4v1234567890"
                  width="100%"
                  height="380"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Stitch & Shine location"
                />
              </div>
              <a href="https://maps.google.com/?q=Banjara+Hills+Hyderabad" target="_blank" rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-white border border-stone-200 hover:border-rose-300 text-stone-600 hover:text-rose-600 text-sm font-medium py-3 rounded-xl transition-all active:bg-stone-50"
              >
                <MapPin size={14} /> Open in Google Maps
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-3xl mx-auto px-4 py-12 md:py-16">
        <div className="text-center mb-8 md:mb-10">
          <p className="text-xs font-semibold uppercase tracking-widest text-rose-400 mb-2">FAQ</p>
          <h2 className="text-2xl md:text-3xl font-bold text-stone-900">Common questions</h2>
        </div>
        <div className="flex flex-col gap-3">
          {faqs.map((faq, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
              className="bg-white rounded-2xl border border-stone-100 px-5 py-4"
            >
              <p className="text-sm font-semibold text-stone-800 mb-1.5">{faq.q}</p>
              <p className="text-sm text-stone-400 leading-relaxed">{faq.a}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-rose-50 py-10 md:py-12">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <h2 className="text-xl font-bold text-stone-900 mb-2">Ready to get started?</h2>
          <p className="text-sm text-stone-400 mb-6">Browse our designs or WhatsApp us directly with your requirement.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href="/gallery" className="bg-stone-900 hover:bg-stone-800 text-white text-sm font-medium px-6 py-3 rounded-full transition-colors text-center">
              Browse designs
            </a>
            <a href={buildGeneralWhatsAppUrl()} target="_blank" rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white text-sm font-medium px-6 py-3 rounded-full transition-colors"
            >
              <MessageCircle size={15} /> WhatsApp us
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}
