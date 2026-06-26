import type { Metadata } from "next"
import { Geist } from "next/font/google"
import { Toaster } from "sonner"
import { buildMetadata } from "@/lib/seo"
import LocalBusinessSchema from "@/components/shared/LocalBusinessSchema"
import "./globals.css"

const geist = Geist({ subsets: ["latin"], variable: "--font-geist-sans" })

export const metadata: Metadata = buildMetadata({})

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geist.variable} h-full antialiased`}>
      <head>
        <LocalBusinessSchema />
      </head>
      <body className="min-h-full flex flex-col bg-white text-stone-900">
        {children}
        <Toaster position="top-center" richColors />
      </body>
    </html>
  )
}
