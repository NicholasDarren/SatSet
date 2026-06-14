"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { useRouter } from "next/navigation"
import { ChevronLeft, Star, MapPin, Heart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { MainNavbar } from "@/components/layout"
import { useWishlistStore, useAuthStore } from "@/store"

export default function WishlistPage() {
  const router = useRouter()
  const { user } = useAuthStore()
  const {
    wishlistedMerchants,
    toggleMerchant,
  } = useWishlistStore()

  const [merchants, setMerchants] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(true)

  // Redirect if not logged in
  useEffect(() => {
    if (!user) {
      router.push("/login")
    }
  }, [user, router])

  useEffect(() => {
    async function fetchWishlistDetails() {
      if (!user?.id) return

      try {
        setIsLoading(true)
        const res = await fetch(`/api/wishlist?userId=${user.id}`)
        const json = await res.json()
        if (json.success && json.data) {
          setMerchants(json.data.merchants || [])
        }
      } catch (err) {
        console.error("Error fetching wishlist details:", err)
      } finally {
        setIsLoading(false)
      }
    }

    if (user?.id) {
      fetchWishlistDetails()
    }
  }, [user?.id])

  // Filter based on store state for instant UI update when toggling off
  const displayedMerchants = merchants.filter((m) =>
    wishlistedMerchants.includes(m.id)
  )

  return (
    <div className="min-h-screen bg-[#F5F5F5] pb-24">
      {/* ============ HEADER ============ */}
      <header className="sticky top-0 z-50 bg-white border-b border-[#E0E0E0] shadow-sm">
        <div className="max-w-5xl mx-auto flex items-center gap-4 px-6 py-3">
          <Link href="/profile" className="text-[#FF6B00]">
            <ChevronLeft className="w-6 h-6" />
          </Link>
          <h1 className="text-lg font-semibold text-[#1A1A1A] flex-1">
            Merchant Favorit
          </h1>
        </div>
      </header>

      {/* ============ MAIN CONTENT AREA ============ */}
      <div className="relative">
        {/* Left Side Decoration */}
        <div className="hidden lg:block fixed left-0 top-0 bottom-0 w-[calc((100vw-64rem)/2)] pointer-events-none select-none z-10" aria-hidden="true">
          <div className="absolute -left-16 top-[30%] w-44 h-44 rounded-full border-[3px] border-[#FF6B00]/15" />
          <svg className="absolute left-6 top-[50%] opacity-20" width="70" height="100" viewBox="0 0 70 100">
            {[0, 10, 20, 30, 40, 50, 60, 70, 80, 90].map((y) => (
              <line key={y} x1="0" y1={y} x2="60" y2={y + 12} stroke="#FF6B00" strokeWidth="2.5" />
            ))}
          </svg>
        </div>

        {/* Right Side Decoration */}
        <div className="hidden lg:block fixed right-0 top-0 bottom-0 w-[calc((100vw-64rem)/2)] pointer-events-none select-none z-10" aria-hidden="true">
          <div className="absolute -right-10 top-[18%] w-36 h-36 rounded-full border-[3px] border-[#FF6B00]/12" />
          <div className="absolute right-16 top-[28%] w-8 h-8 rounded-full bg-[#FF6B00]/10" />
        </div>

        {/* Constrained Column */}
        <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-20 py-6">
          <div className="mt-2">
            {isLoading ? (
              // Loading Skeleton
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="bg-white rounded-2xl overflow-hidden border border-[#E5E5E5] p-3 space-y-3 animate-pulse shadow-sm">
                    <div className="w-full h-32 bg-gray-200 rounded-xl" />
                    <div className="w-3/4 h-4 bg-gray-200 rounded" />
                    <div className="flex gap-2">
                      <div className="w-8 h-3 bg-gray-200 rounded" />
                      <div className="w-12 h-3 bg-gray-200 rounded" />
                    </div>
                    <div className="w-1/2 h-3 bg-gray-200 rounded" />
                  </div>
                ))}
              </div>
            ) : displayedMerchants.length === 0 ? (
              <div className="bg-white rounded-3xl p-10 text-center border border-dashed border-gray-300 shadow-sm flex flex-col items-center justify-center space-y-3 mt-4">
                <span className="text-4xl">🏪</span>
                <h3 className="font-bold text-gray-800 text-base">Belum ada Merchant favorit</h3>
                <p className="text-xs text-gray-400 max-w-xs leading-relaxed">
                  Merchant yang Anda simpan sebagai favorit akan muncul di sini agar Anda bisa memesan dengan lebih cepat.
                </p>
                <Link href="/merchants">
                  <Button variant="primary-orange" size="sm" className="px-5 font-bold shadow-md active:scale-95 transition-transform mt-2">
                    Jelajahi Merchant
                  </Button>
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 animate-in fade-in duration-300">
                {displayedMerchants.map((merchant) => (
                  <Link key={merchant.id} href={`/merchants/${merchant.id}`}>
                    <Card className="overflow-hidden bg-white hover:shadow-md transition-shadow relative shadow-sm border border-gray-150">
                      <div className="relative h-32">
                        <Image
                          src={merchant.image || "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400"}
                          alt={merchant.name}
                          fill
                          className="object-cover"
                        />
                        {!merchant.isOpen && (
                          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                            <span className="bg-[#FF3B3B] text-white text-xs px-2 py-0.5 rounded">
                              Tutup
                            </span>
                          </div>
                        )}
                        <button
                          type="button"
                          onClick={(e) => {
                            e.preventDefault()
                            e.stopPropagation()
                            toggleMerchant(merchant.id, user?.id)
                          }}
                          className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-white/90 hover:bg-white flex items-center justify-center shadow-md transition-all active:scale-90 z-30"
                        >
                          <Heart className="w-4 h-4 text-red-500 fill-red-500" />
                        </button>
                      </div>
                      <CardContent className="p-3">
                        <h3 className="font-bold text-sm text-[#1A1A1A] truncate">
                          {merchant.name}
                        </h3>
                        <div className="flex items-center gap-1 mt-1">
                          <Star className="w-3 h-3 text-[#FFB800] fill-[#FFB800]" />
                          <span className="text-xs text-[#1A1A1A] font-semibold">{merchant.rating}</span>
                          <span className="text-xs text-[#9E9E9E]">•</span>
                          <span className="text-xs text-[#9E9E9E] font-medium">{merchant.type}</span>
                        </div>
                        <div className="flex items-center gap-1 mt-1.5">
                          <MapPin className="w-3 h-3 text-[#9E9E9E]" />
                          <span className="text-xs text-[#9E9E9E] font-medium">
                            Ongkir Rp {merchant.deliveryFee.toLocaleString("id-ID")}
                          </span>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Nav */}
      <MainNavbar activeTab="profile" />
    </div>
  )
}
