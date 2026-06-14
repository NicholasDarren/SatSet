"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { useRouter } from "next/navigation"
import { Bell, ChevronLeft, ChevronRight, MapPin, Star, DollarSign, Package, Compass, Clock, Check, Power, Heart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { MainNavbar } from "@/components/layout"
import { useAuthStore, useWishlistStore } from "@/store"

// Mock data for banners
const banners = [
  { id: 1, title: "Weekend Promo", subtitle: "25% Off for Food & Beverages", image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800" },
  { id: 2, title: "Free Delivery", subtitle: "Min. Order Rp 50,000", image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800" },
  { id: 3, title: "Affordable Print", subtitle: "starting from Rp 100/page", image: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=800" },
]

// Mock data for merchants
const merchants = [
  { id: "1", name: "Warung Nusantara", type: "Food", rating: 4.8, deliveryFee: 5000, minOrder: 15000, image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400", isOpen: true },
  { id: "2", name: "Kopi Kita", type: "Beverages", rating: 4.6, deliveryFee: 5000, minOrder: 10000, image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400", isOpen: true },
  { id: "3", name: "Toko Serba Ada", type: "Items", rating: 4.5, deliveryFee: 8000, minOrder: 25000, image: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=400", isOpen: true },
  { id: "4", name: "Print Quick", type: "Print", rating: 4.7, deliveryFee: 8000, minOrder: 5000, image: "https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?w=400", isOpen: false },
  { id: "5", name: "Bakso Mantap", type: "Food", rating: 4.9, deliveryFee: 12000, minOrder: 20000, image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400", isOpen: true },
  { id: "6", name: "Teh Manis", type: "Beverages", rating: 4.4, deliveryFee: 12000, minOrder: 8000, image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400", isOpen: true },
  { id: "7", name: "Nasi Goreng Mas Jo", type: "Food", rating: 4.3, deliveryFee: 5000, minOrder: 12000, image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400", isOpen: true },
  { id: "8", name: "Jus Segar", type: "Beverages", rating: 4.2, deliveryFee: 8000, minOrder: 10000, image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400", isOpen: true },
  { id: "9", name: "Geprek Bensu", type: "Food", rating: 4.7, deliveryFee: 8000, minOrder: 15000, image: "https://images.unsplash.com/photo-1562967914-608f82629710?w=400", isOpen: true },
  { id: "10", name: "Chatime", type: "Beverages", rating: 4.6, deliveryFee: 5000, minOrder: 12000, image: "https://images.unsplash.com/photo-1541658016709-82535e94bc69?w=400", isOpen: true },
  { id: "11", name: "Starbucks", type: "Beverages", rating: 4.8, deliveryFee: 12000, minOrder: 25000, image: "https://images.unsplash.com/photo-1541167760496-1628856ab772?w=400", isOpen: true },
  { id: "12", name: "Indomaret Point", type: "Items", rating: 4.5, deliveryFee: 5000, minOrder: 10000, image: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=400", isOpen: true },
  { id: "13", name: "Fotokopi Murah", type: "Print", rating: 4.4, deliveryFee: 8000, minOrder: 3000, image: "https://images.unsplash.com/photo-1562654501-a0ccc0fc3fb1?w=400", isOpen: true },
  { id: "14", name: "Sate Ayam Madura", type: "Food", rating: 4.6, deliveryFee: 12000, minOrder: 15000, image: "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=400", isOpen: true },
  { id: "15", name: "Ayam Keprabon", type: "Food", rating: 4.7, deliveryFee: 5000, minOrder: 15000, image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400", isOpen: true },
]

// Service categories with icons
const serviceCategories = [
  {
    id: "food",
    name: "Food",
    route: "/merchants?category=Food",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" /><path d="M7 2v20" /><path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7" />
      </svg>
    ),
    color: "#FF6B00",
    bgColor: "#FFF3EB",
  },
  {
    id: "beverages",
    name: "Beverages",
    route: "/merchants?category=Beverages",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 8h1a4 4 0 0 1 0 8h-1" /><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z" /><line x1="6" y1="1" x2="6" y2="4" /><line x1="10" y1="1" x2="10" y2="4" /><line x1="14" y1="1" x2="14" y2="4" />
      </svg>
    ),
    color: "#FF8A00",
    bgColor: "#FFF5EB",
  },
  {
    id: "print",
    name: "Print",
    route: "/merchants?category=Print",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="6 9 6 2 18 2 18 9" /><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" /><rect x="6" y="14" width="12" height="8" />
      </svg>
    ),
    color: "#3B82F6",
    bgColor: "#EBF2FF",
  },
  {
    id: "package",
    name: "Package",
    route: "/merchants?category=Items",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16.5 9.4 7.55 4.24" /><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" /><polyline points="3.29 7 12 12 20.71 7" /><line x1="12" y1="22" x2="12" y2="12" />
      </svg>
    ),
    color: "#10B981",
    bgColor: "#ECFDF5",
  },
  {
    id: "custom",
    name: "Custom",
    route: "/cart?type=CUSTOM",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 20h9" /><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
      </svg>
    ),
    color: "#8B5CF6",
    bgColor: "#F3EEFF",
  },
]

export default function HomePage() {
  const router = useRouter()
  const { user, isHustlerMode } = useAuthStore()
  const { toggleMerchant, isMerchantWishlisted } = useWishlistStore()
  
  // Carousel states
  const [currentBanner, setCurrentBanner] = useState(0)
  const [searchQuery, setSearchQuery] = useState("")
  const [isPageLoading, setIsPageLoading] = useState(true)

  // Redirect if in Hustler Mode
  useEffect(() => {
    if (isHustlerMode && user?.role === "hustler") {
      router.push("/hustler/home")
    }
  }, [isHustlerMode, user, router])

  // Mock loading animation on mount
  useEffect(() => {
    const timer = setTimeout(() => setIsPageLoading(false), 1000)
    return () => clearTimeout(timer)
  }, [])

  const nextBanner = () => {
    setCurrentBanner((prev) => (prev + 1) % banners.length)
  }

  const prevBanner = () => {
    setCurrentBanner((prev) => (prev - 1 + banners.length) % banners.length)
  }

  // Show all merchants, filtered only by search query
  const displayedMerchants = merchants.filter((merchant) =>
    merchant.name.toLowerCase().includes(searchQuery.toLowerCase())
  )

  // =========================================================================
  // 2. STANDARD CUSTOMER HOME VIEW
  // =========================================================================
  return (
    <div className="min-h-screen bg-[#F5F5F5] pb-20 md:pb-28">
      {/* ============ HEADER — border goes edge-to-edge ============ */}
      <header className="sticky top-0 z-50 bg-white border-b border-[#E0E0E0] shadow-sm">
        <div className="max-w-5xl mx-auto flex items-center justify-between px-6 py-3">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-[#FF6B00] rounded-lg flex items-center justify-center text-white font-bold text-xl">S</div>
            <span className="text-xl font-bold text-[#FF6B00]">SATSET</span>
          </div>

          {/* Notification */}
          <Link href="/notifications">
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="w-5 h-5 text-[#1A1A1A]" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-[#FF3B3B] rounded-full" />
            </Button>
          </Link>
        </div>
      </header>

      {/* ============ MAIN CONTENT AREA — with side decorations ============ */}
      <div className="relative">
        {/* ===== LEFT decorative assets (lg only) ===== */}
        <div className="hidden lg:block fixed left-0 top-0 bottom-0 w-[calc((100vw-64rem)/2)] pointer-events-none select-none z-10" aria-hidden="true">
          <div className="absolute -left-16 top-[30%] w-44 h-44 rounded-full border-[3px] border-[#FF6B00]/15" />
          <svg className="absolute left-6 top-[50%] opacity-20" width="70" height="100" viewBox="0 0 70 100">
            {[0, 10, 20, 30, 40, 50, 60, 70, 80, 90].map((y) => (
              <line key={y} x1="0" y1={y} x2="60" y2={y + 12} stroke="#FF6B00" strokeWidth="2.5" />
            ))}
          </svg>
          <div className="absolute left-12 top-[25%] w-5 h-5 rounded-full bg-[#FF6B00]/15" />
          <div className="absolute -left-8 top-[65%] w-24 h-24 rounded-full bg-[#FF6B00]/5" />
        </div>

        {/* ===== RIGHT decorative assets (lg only) ===== */}
        <div className="hidden lg:block fixed right-0 top-0 bottom-0 w-[calc((100vw-64rem)/2)] pointer-events-none select-none z-10" aria-hidden="true">
          <div className="absolute -right-10 top-[18%] w-36 h-36 rounded-full border-[3px] border-[#FF6B00]/12" />
          <div className="absolute right-16 top-[28%] w-8 h-8 rounded-full bg-[#FF6B00]/10" />
          <svg className="absolute right-8 top-[45%] opacity-10" width="36" height="36" viewBox="0 0 36 36">
            <polygon points="18,2 34,34 2,34" fill="none" stroke="#FF6B00" strokeWidth="2.5" />
          </svg>
          <div className="absolute -right-6 top-[70%] w-20 h-20 rounded-full bg-[#FF6B00]/5" />
        </div>

        {/* ============ CONSTRAINED CONTENT COLUMN ============ */}
        <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-20">
          {isPageLoading ? (
            <div className="space-y-6">
              {/* Banner Skeleton */}
              <div className="pt-6 pb-2">
                <div className="w-full h-48 md:h-64 bg-gray-200 rounded-2xl animate-pulse" />
              </div>

              {/* Service categories Skeleton */}
              <div className="py-8 lg:py-10">
                <div className="w-full grid grid-cols-5 gap-2 sm:gap-4 justify-items-center">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <div key={i} className="flex flex-col items-center gap-2.5 animate-pulse">
                      <div className="w-16 h-16 sm:w-[72px] sm:h-[72px] bg-gray-200 rounded-2xl" />
                      <div className="w-12 h-3 bg-gray-200 rounded" />
                    </div>
                  ))}
                </div>
              </div>

              {/* Section Divider */}
              <div className="mx-8 sm:mx-16 border-t border-[#E5E5E5]" />

              {/* Merchant Grid Skeleton */}
              <div className="py-6 space-y-4">
                <div className="flex items-center justify-between animate-pulse">
                  <div className="w-36 h-5 bg-gray-200 rounded" />
                  <div className="w-16 h-4 bg-gray-200 rounded" />
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                    <div key={i} className="bg-white rounded-2xl overflow-hidden border border-[#E5E5E5] p-3 space-y-3 animate-pulse">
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
              </div>
            </div>
          ) : (
            <>
              {/* Banner Carousel */}
              <section className="pt-6 pb-2">
                <div className="relative overflow-hidden rounded-2xl shadow-sm">
                  <div
                    className="flex transition-transform duration-300 ease-out"
                    style={{ transform: `translateX(-${currentBanner * 100}%)` }}
                  >
                    {banners.map((banner) => (
                      <div
                        key={banner.id}
                        className="w-full flex-shrink-0 relative h-48 md:h-64"
                      >
                        <Image
                          src={banner.image}
                          alt={banner.title}
                          fill
                          className="object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-5">
                          <h2 className="text-white text-xl font-bold">{banner.title}</h2>
                          <p className="text-white/90 text-sm">{banner.subtitle}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Carousel Controls */}
                  <button
                    onClick={prevBanner}
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-white/80 rounded-full flex items-center justify-center hover:bg-white transition-colors shadow-sm"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={nextBanner}
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-white/80 rounded-full flex items-center justify-center hover:bg-white transition-colors shadow-sm"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>

                  {/* Carousel Indicators */}
                  <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
                    {banners.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentBanner(index)}
                        className={`w-2 h-2 rounded-full transition-colors ${index === currentBanner ? "bg-white" : "bg-white/50"}`}
                      />
                    ))}
                  </div>
                </div>
              </section>

              {/* Service categories */}
              <section className="py-8 lg:py-10">
                <div className="w-full grid grid-cols-5 gap-2 sm:gap-4 justify-items-center">
                  {serviceCategories.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => router.push(cat.route)}
                      className="group flex flex-col items-center gap-2.5 outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B00] focus-visible:ring-offset-2 rounded-2xl transition-transform active:scale-95 flex-shrink-0 min-w-[72px]"
                    >
                      <div
                        className="relative w-16 h-16 sm:w-[72px] sm:h-[72px] rounded-2xl flex items-center justify-center transition-all duration-200 shadow-sm group-hover:shadow-md group-hover:-translate-y-0.5"
                        style={{
                          backgroundColor: cat.bgColor,
                          color: cat.color,
                        }}
                      >
                        {cat.icon}
                      </div>
                      <span
                        className="text-xs sm:text-[13px] font-bold text-center leading-tight max-w-[100px] transition-colors duration-200"
                        style={{ color: "#6B7280" }}
                      >
                        {cat.name}
                      </span>
                    </button>
                  ))}
                </div>
              </section>

              {/* Section Divider */}
              <div className="mx-8 sm:mx-16 border-t border-[#E5E5E5]" />

              {/* Merchant Grid */}
              <section className="py-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-semibold text-[#1A1A1A]">Nearby Merchants</h2>
                  <Link href="/merchants" className="text-sm text-[#FF6B00] font-medium hover:underline">
                    View All
                  </Link>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {displayedMerchants.slice(0, 8).map((merchant) => (
                    <Link key={merchant.id} href={`/merchants/${merchant.id}`}>
                      <Card className="overflow-hidden bg-white hover:shadow-md transition-shadow">
                        <div className="relative h-32">
                          <Image
                            src={merchant.image}
                            alt={merchant.name}
                            fill
                            className="object-cover"
                          />
                          {!merchant.isOpen && (
                            <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                              <span className="bg-[#FF3B3B] text-white text-xs px-2 py-1 rounded">
                                Closed
                              </span>
                            </div>
                          )}
                          <button
                            type="button"
                            onClick={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              toggleMerchant(merchant.id, user?.id);
                            }}
                            className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-white/90 hover:bg-white flex items-center justify-center shadow-md transition-all active:scale-90 z-30"
                          >
                            <Heart
                              className={`w-4 h-4 transition-colors ${
                                isMerchantWishlisted(merchant.id)
                                  ? "text-red-500 fill-red-500"
                                  : "text-gray-400"
                              }`}
                            />
                          </button>
                        </div>
                        <CardContent className="p-3">
                          <h3 className="font-semibold text-sm text-[#1A1A1A] truncate">
                            {merchant.name}
                          </h3>
                          <div className="flex items-center gap-1 mt-1">
                            <Star className="w-3 h-3 text-[#FFB800] fill-[#FFB800]" />
                            <span className="text-xs text-[#1A1A1A]">{merchant.rating}</span>
                            <span className="text-xs text-[#9E9E9E]">•</span>
                            <span className="text-xs text-[#9E9E9E]">{merchant.type}</span>
                          </div>
                          <div className="flex items-center gap-1 mt-1">
                            <MapPin className="w-3 h-3 text-[#9E9E9E]" />
                            <span className="text-xs text-[#9E9E9E]">
                              Rp {merchant.deliveryFee.toLocaleString("id-ID")}
                            </span>
                          </div>
                        </CardContent>
                      </Card>
                    </Link>
                  ))}
                </div>

                {displayedMerchants.length === 0 && (
                  <div className="bg-white rounded-2xl p-10 text-center border border-dashed border-gray-300 mt-2">
                    <p className="text-gray-400 font-semibold">No merchants found in this category</p>
                  </div>
                )}
              </section>
            </>
          )}
        </div>
      </div>

      {/* Bottom Navigation */}
      <MainNavbar activeTab="home" />
    </div>
  )
}
