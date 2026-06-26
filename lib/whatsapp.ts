export interface WhatsAppDesign {
  name: string
  code: string
  category: string
  imageUrl: string
  pageUrl: string
}

export function buildWhatsAppUrl(design: WhatsAppDesign): string {
  const number = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER
  const message = [
    `Hi! I'm interested in this embroidery design:`,
    ``,
    `*${design.name}*`,
    `Code: ${design.code}`,
    `Category: ${design.category}`,
    ``,
    `View design: ${design.pageUrl}`,
    ``,
    `Please share pricing and availability.`,
  ].join("\n")

  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`
}

export function buildGeneralWhatsAppUrl(message?: string): string {
  const number = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER
  const text = message ?? "Hi! I'd like to know more about your embroidery designs."
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`
}
