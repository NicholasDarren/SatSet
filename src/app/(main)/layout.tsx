"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useAuthStore, useWishlistStore } from "@/store"

export default function ProtectedMainLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const { isAuthenticated, user } = useAuthStore()
  const { loadWishlist } = useWishlistStore()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (isAuthenticated && user?.id) {
      loadWishlist(user.id)
    }
  }, [isAuthenticated, user, loadWishlist])

  useEffect(() => {
    if (mounted && !isAuthenticated && !user) {
      router.push("/login")
    }
  }, [mounted, isAuthenticated, user, router])

  if (!mounted || (!isAuthenticated && !user)) {
    return (
      <div className="min-h-screen bg-[#F5F5F5] flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-[#FF6B00] border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  return <>{children}</>
}
