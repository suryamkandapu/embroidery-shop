import AdminSidebar from "@/components/admin/AdminSidebar"
import { createClient } from "@/lib/supabase/server"

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  // Login page — no sidebar
  if (!user) {
    return <>{children}</>
  }

  return (
    <div className="min-h-screen flex bg-stone-50">
      <AdminSidebar userEmail={user.email ?? ""} />
      <main className="flex-1 min-w-0 p-6 md:p-8">{children}</main>
    </div>
  )
}
