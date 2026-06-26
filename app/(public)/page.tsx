import type { Metadata } from "next"
import { buildMetadata } from "@/lib/seo"
import HeroSection from "@/components/home/HeroSection"
import TrendingBanner from "@/components/home/TrendingBanner"
import BestSellersSection from "@/components/home/BestSellersSection"
import TrendingSection from "@/components/home/TrendingSection"
import BeforeAfterSection from "@/components/home/BeforeAfterSection"
import NewArrivalsSection from "@/components/home/NewArrivalsSection"
import HowItWorksSection from "@/components/home/HowItWorksSection"
import TestimonialsSection from "@/components/home/TestimonialsSection"
import WhatsAppCTASection from "@/components/home/WhatsAppCTASection"
import ChatbotWidget from "@/components/home/ChatbotWidget"

export const metadata: Metadata = buildMetadata({
  path: "/",
})

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <TrendingBanner />
      <BestSellersSection />
      <TrendingSection />
      <BeforeAfterSection />
      <NewArrivalsSection />
      <HowItWorksSection />
      <TestimonialsSection />
      <WhatsAppCTASection />
      <ChatbotWidget />
    </main>
  )
}
