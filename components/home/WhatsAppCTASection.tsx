import { MessageCircle } from "lucide-react"
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp"

export default function WhatsAppCTASection() {
  return (
    <section className="bg-emerald-600 py-12 md:py-14">
      <div className="max-w-3xl mx-auto px-4 text-center">
        <div className="w-12 h-12 md:w-14 md:h-14 rounded-2xl bg-white/20 flex items-center justify-center mx-auto mb-4">
          <MessageCircle size={24} className="text-white" />
        </div>
        <h2 className="text-xl md:text-3xl font-bold text-white mb-3">
          Have a design in mind?
        </h2>
        <p className="text-emerald-100 text-sm leading-relaxed mb-6 max-w-md mx-auto">
          Tell us your blouse style, occasion, and any reference images — we'll
          create a custom embroidery design just for you.
        </p>
        <a
          href={buildGeneralWhatsAppUrl(
            "Hi! I have a custom blouse embroidery requirement. Can you help?"
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2.5 bg-white text-emerald-700 font-semibold text-sm px-6 md:px-8 py-3 md:py-3.5 rounded-full hover:bg-emerald-50 active:bg-emerald-100 transition-colors shadow-lg"
        >
          <MessageCircle size={16} />
          Chat with us on WhatsApp
        </a>
        <p className="text-emerald-200 text-xs mt-4">Usually replies within 1–2 hours · Mon–Sat</p>
      </div>
    </section>
  )
}
