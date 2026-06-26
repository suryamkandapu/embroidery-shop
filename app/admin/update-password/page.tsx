"use client"
import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import { toast } from "sonner"
import { Eye, EyeOff, ShieldCheck } from "lucide-react"

export default function UpdatePasswordPage() {
  const router = useRouter()
  const [password, setPassword] = useState("")
  const [confirm, setConfirm] = useState("")
  const [showPw, setShowPw] = useState(false)
  const [loading, setLoading] = useState(false)
  const [ready, setReady] = useState(false)
  const [error, setError] = useState("")

  useEffect(() => {
    const supabase = createClient()

    // Parse hash manually from URL since Next.js can't read it server-side
    const hash = window.location.hash.substring(1)
    const params = new URLSearchParams(hash)
    const accessToken = params.get("access_token")
    const refreshToken = params.get("refresh_token")
    const type = params.get("type")

    if (type === "recovery" && accessToken && refreshToken) {
      // Set the session from the tokens in the hash
      supabase.auth.setSession({
        access_token: accessToken,
        refresh_token: refreshToken,
      }).then(({ error }) => {
        if (error) {
          setError("Link is invalid or expired. Please request a new one.")
        } else {
          setReady(true)
          // Clean the hash from the URL without triggering a reload
          window.history.replaceState(null, "", window.location.pathname)
        }
      })
    } else {
      setError("Invalid reset link. Please request a new password reset.")
    }
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (password.length < 8) return toast.error("Password must be at least 8 characters")
    if (password !== confirm) return toast.error("Passwords do not match")

    setLoading(true)
    const supabase = createClient()
    const { error } = await supabase.auth.updateUser({ password })

    if (error) {
      toast.error(error.message)
      setLoading(false)
      return
    }

    toast.success("Password updated! Redirecting...")
    setTimeout(() => router.push("/admin/dashboard"), 1500)
  }

  return (
    <div className="min-h-screen bg-stone-50 flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <span className="text-4xl">🧵</span>
          <h1 className="text-xl font-bold text-stone-900 mt-3">Set new password</h1>
          <p className="text-sm text-stone-400 mt-1">Choose a strong password</p>
        </div>

        <div className="bg-white rounded-2xl border border-stone-100 shadow-sm p-6">
          {error ? (
            <div className="text-center py-4 flex flex-col items-center gap-3">
              <p className="text-sm text-red-500 font-medium">{error}</p>
              
               <a
                href="/admin/forgot-password"
                className="text-xs text-rose-500 hover:text-rose-600 underline"
                >
                Request a new reset link
                </a>
            </div>
          ) : !ready ? (
            <div className="text-center py-6 flex flex-col items-center gap-3">
              <div className="w-10 h-10 rounded-full border-2 border-rose-200 border-t-rose-500 animate-spin" />
              <p className="text-sm text-stone-400">Verifying reset link...</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="flex items-center gap-2 bg-emerald-50 text-emerald-600 px-3 py-2 rounded-xl text-xs font-medium mb-1">
                <ShieldCheck size={14} />
                Verified — set your new password below
              </div>

              <div>
                <label className="text-xs font-semibold text-stone-600 mb-1.5 block">New password</label>
                <div className="relative">
                  <input
                    type={showPw ? "text" : "password"}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Min. 8 characters"
                    className="w-full px-4 py-2.5 text-sm border border-stone-200 rounded-xl focus:outline-none focus:border-rose-300 pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPw((v) => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600"
                  >
                    {showPw ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-stone-600 mb-1.5 block">Confirm password</label>
                <input
                  type={showPw ? "text" : "password"}
                  required
                  value={confirm}
                  onChange={(e) => setConfirm(e.target.value)}
                  placeholder="Repeat password"
                  className="w-full px-4 py-2.5 text-sm border border-stone-200 rounded-xl focus:outline-none focus:border-rose-300"
                />
                {confirm && password !== confirm && (
                  <p className="text-xs text-red-400 mt-1">Passwords don't match</p>
                )}
              </div>

              <button
                type="submit"
                disabled={loading || password !== confirm || password.length < 8}
                className="w-full bg-rose-500 hover:bg-rose-600 disabled:opacity-60 text-white font-semibold py-3 rounded-xl text-sm transition-colors mt-1"
              >
                {loading ? "Updating..." : "Update password"}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}