export type Design = {
  id: string
  name: string
  code: string
  description: string | null
  category_id: string
  image_url: string
  cloudinary_public_id: string
  is_visible: boolean
  is_trending: boolean
  is_best_seller: boolean
  is_new_arrival: boolean
  sort_order: number
  created_at: string
  category?: { id: string; name: string; slug: string }
}
