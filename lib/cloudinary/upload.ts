export async function uploadToCloudinary(file: File): Promise<{ url: string; publicId: string }> {
  const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME
  if (!cloudName) throw new Error("Cloudinary cloud name not configured")

  const formData = new FormData()
  formData.append("file", file)
  formData.append("upload_preset", "embroidery-studio") 
  formData.append("folder", "embroidery-shop/designs")

  const res = await fetch(
    `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
    { method: "POST", body: formData }
  )

  if (!res.ok) {
    const errData = await res.json()
    console.error("Cloudinary error:", errData)
    console.log("Uploading to cloud:", cloudName)
    throw new Error(errData?.error?.message ?? "Cloudinary upload failed")
  }

  const data = await res.json()
  return {
    url: data.secure_url as string,
    publicId: data.public_id as string,
  }
}

export async function deleteFromCloudinary(publicId: string): Promise<void> {
  // Deletion must go through your own API route (needs API secret server-side)
  await fetch("/api/cloudinary/delete", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ publicId }),
  })
}
