import { notFound } from "next/navigation"
import type { Metadata } from "next"
import { createClient } from "@/lib/supabase/server"
import DesignDetail from "@/components/design/DesignDetail"
import RelatedDesigns from "@/components/design/RelatedDesigns"
import ChatbotWidget from "@/components/home/ChatbotWidget"

interface Props {
  params: Promise<{ id: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params
  const supabase = await createClient()
  const { data } = await supabase
    .from("designs")
    .select("name, description, image_url")
    .eq("id", id)
    .single()

  if (!data) return { title: "Design not found" }

  return {
    title: `${data.name} | Stitch & Shine`,
    description: data.description ?? `Hand embroidered blouse design — ${data.name}`,
    openGraph: {
      title: data.name,
      images: [{ url: data.image_url }],
    },
  }
}

export default async function DesignPage({ params }: Props) {
  const { id } = await params
  const supabase = await createClient()

  const { data: design } = await supabase
    .from("designs")
    .select("*, category:categories(id, name, slug)")
    .eq("id", id)
    .eq("is_visible", true)
    .single()

  if (!design) notFound()

  return (
    <>
      <DesignDetail design={design} />
      <RelatedDesigns currentId={design.id} categoryId={design.category_id} />
      <ChatbotWidget />
    </>
  )
}
