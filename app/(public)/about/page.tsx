import { buildMetadata } from "@/lib/seo"
import AboutPageClient from "./AboutPageClient"

export const metadata = buildMetadata({
  title: "About Us",
  description:
    "Stitch & Shine — Hyderabad's trusted blouse embroidery studio since 2018. Hand-crafted zari, mirror work, thread florals and custom designs. Visit us in Banjara Hills.",
  path: "/about",
})

export default function AboutPage() {
  return <AboutPageClient />
}
