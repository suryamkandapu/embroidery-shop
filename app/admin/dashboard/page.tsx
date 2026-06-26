import { createClient } from "@/lib/supabase/server"
import { Images, TrendingUp, Star, Sparkles, Tag, MessageSquare } from "lucide-react"
import Link from "next/link"

type RecentDesign = {
  id: string
  name: string
  code: string
  image_url: string | null
  is_visible: boolean
  created_at: string
  category: {
    name: string
  }[] | null
}

async function getStats() {
  const supabase = await createClient()

  const [
    { count: total },
    { count: visible },
    { count: trending },
    { count: bestSeller },
    { count: newArrival },
    { count: categories },
    { count: chatbotQAs },
  ] = await Promise.all([
    supabase.from("designs").select("*", { count: "exact", head: true }),
    supabase.from("designs").select("*", { count: "exact", head: true }).eq("is_visible", true),
    supabase.from("designs").select("*", { count: "exact", head: true }).eq("is_trending", true),
    supabase.from("designs").select("*", { count: "exact", head: true }).eq("is_best_seller", true),
    supabase.from("designs").select("*", { count: "exact", head: true }).eq("is_new_arrival", true),
    supabase.from("categories").select("*", { count: "exact", head: true }),
    supabase.from("chatbot_qa").select("*", { count: "exact", head: true }).eq("is_active", true),
  ])

  return {
    total,
    visible,
    trending,
    bestSeller,
    newArrival,
    categories,
    chatbotQAs,
  }
}

async function getRecentDesigns(): Promise<RecentDesign[]> {
  const supabase = await createClient()

  const { data } = await supabase
    .from("designs")
    .select(
      "id, name, code, image_url, is_visible, created_at, category:categories(name)"
    )
    .order("created_at", { ascending: false })
    .limit(5)

  return (data as RecentDesign[]) ?? []
}

export default async function DashboardPage() {
  const [stats, recent] = await Promise.all([
    getStats(),
    getRecentDesigns(),
  ])

  const statCards = [
    {
      label: "Total designs",
      value: stats.total ?? 0,
      icon: Images,
      color: "bg-rose-50 text-rose-500",
      href: "/admin/designs",
    },
    {
      label: "Visible",
      value: stats.visible ?? 0,
      icon: Images,
      color: "bg-emerald-50 text-emerald-500",
      href: "/admin/designs",
    },
    {
      label: "Trending",
      value: stats.trending ?? 0,
      icon: TrendingUp,
      color: "bg-violet-50 text-violet-500",
      href: "/admin/designs?tag=trending",
    },
    {
      label: "Best sellers",
      value: stats.bestSeller ?? 0,
      icon: Star,
      color: "bg-amber-50 text-amber-500",
      href: "/admin/designs?tag=best_seller",
    },
    {
      label: "New arrivals",
      value: stats.newArrival ?? 0,
      icon: Sparkles,
      color: "bg-sky-50 text-sky-500",
      href: "/admin/designs?tag=new_arrival",
    },
    {
      label: "Categories",
      value: stats.categories ?? 0,
      icon: Tag,
      color: "bg-stone-100 text-stone-500",
      href: "/admin/categories",
    },
    {
      label: "Chatbot Q&As",
      value: stats.chatbotQAs ?? 0,
      icon: MessageSquare,
      color: "bg-pink-50 text-pink-500",
      href: "/admin/chatbot",
    },
  ]

  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-stone-900">Dashboard</h1>
        <p className="text-sm text-stone-400 mt-1">
          Overview of your embroidery shop
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        {statCards.map((s) => {
          const Icon = s.icon

          return (
            <Link
              key={s.label}
              href={s.href}
              className="bg-white rounded-2xl border border-stone-100 p-4 hover:shadow-sm hover:border-stone-200 transition-all"
            >
              <div
                className={`w-9 h-9 rounded-xl ${s.color} flex items-center justify-center mb-3`}
              >
                <Icon size={16} />
              </div>

              <p className="text-2xl font-bold text-stone-900">
                {s.value}
              </p>

              <p className="text-xs text-stone-400 mt-0.5">
                {s.label}
              </p>
            </Link>
          )
        })}
      </div>

      <div className="bg-white rounded-2xl border border-stone-100">
        <div className="flex items-center justify-between px-5 py-4 border-b border-stone-100">
          <h2 className="text-sm font-bold text-stone-800">
            Recently added
          </h2>

          <Link
            href="/admin/designs"
            className="text-xs text-rose-500 hover:text-rose-600"
          >
            View all →
          </Link>
        </div>

        <div className="divide-y divide-stone-50">
          {recent.length === 0 ? (
            <div className="px-5 py-10 text-center text-stone-400 text-sm">
              No designs yet — add your first one!
            </div>
          ) : (
            recent.map((d) => (
              <div
                key={d.id}
                className="flex items-center gap-4 px-5 py-3"
              >
                <div className="w-10 h-10 rounded-xl overflow-hidden bg-rose-50 shrink-0">
                  {d.image_url ? (
                    <img
                      src={d.image_url}
                      alt={d.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-rose-200 text-lg">
                      🪡
                    </div>
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-stone-800 truncate">
                    {d.name}
                  </p>

                  <p className="text-xs text-stone-400">
                    #{d.code} · {d.category?.[0]?.name ?? "—"}
                  </p>
                </div>

                <span
                  className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                    d.is_visible
                      ? "bg-emerald-50 text-emerald-600"
                      : "bg-stone-100 text-stone-400"
                  }`}
                >
                  {d.is_visible ? "Visible" : "Hidden"}
                </span>

                <Link
                  href="/admin/designs"
                  className="text-xs text-stone-400 hover:text-stone-600"
                >
                  Edit →
                </Link>
              </div>
            ))
          )}
        </div>
      </div>

      <div className="mt-6 grid grid-cols-2 md:grid-cols-3 gap-3">
        {[
          {
            label: "Upload new design",
            href: "/admin/designs",
            emoji: "📤",
          },
          {
            label: "Manage categories",
            href: "/admin/categories",
            emoji: "🏷️",
          },
          {
            label: "Edit chatbot Q&A",
            href: "/admin/chatbot",
            emoji: "💬",
          },
        ].map((a) => (
          <Link
            key={a.label}
            href={a.href}
            className="bg-white border border-stone-100 rounded-2xl px-4 py-4 flex items-center gap-3 hover:border-rose-200 hover:bg-rose-50/30 transition-all"
          >
            <span className="text-xl">{a.emoji}</span>

            <span className="text-sm font-medium text-stone-700">
              {a.label}
            </span>
          </Link>
        ))}
      </div>
    </div>
  )
}