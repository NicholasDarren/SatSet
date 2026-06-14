"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { Star, MapPin, Clock, ChevronLeft, Minus, Plus, ShoppingCart, Heart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { MainNavbar } from "@/components/layout"
import { useCartStore, useWishlistStore, useAuthStore } from "@/store"

type Tab = "Menu" | "Reviews" | "Info"

interface MenuItem {
  id: string
  name: string
  description: string
  price: number
  category: string
  image: string
  isAvailable: boolean
}

interface MenuCategory {
  category: string
  items: MenuItem[]
}

interface CartItem {
  item: MenuItem
  quantity: number
}

export default function MerchantDetailPage({ params }: { params: { id: string } }) {
  const [activeTab, setActiveTab] = useState<Tab>("Menu")
  const [showCart, setShowCart] = useState(false)
  const [merchant, setMerchant] = useState<any>(null)
  const [menuCategories, setMenuCategories] = useState<MenuCategory[]>([])
  const [mockReviews, setMockReviews] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState<boolean>(true)
  const [error, setError] = useState<string>("")

  // Global cart store
  const cartStore = useCartStore()
  const { user } = useAuthStore()
  const { toggleMerchant, isMerchantWishlisted } = useWishlistStore()

  useEffect(() => {
    async function fetchMerchantData() {
      try {
        setIsLoading(true)
        const res = await fetch(`/api/merchants/${params.id}`)
        const json = await res.json()
        if (json.success && json.data) {
          const { menuCategories, reviews, ...merchantInfo } = json.data
          setMerchant(merchantInfo)
          setMenuCategories(menuCategories)
          setMockReviews(reviews)
          // Determine order type from merchant category
          const catMap: Record<string, 'FOOD' | 'PRINT' | 'PACKAGE'> = {
            food: 'FOOD', beverages: 'FOOD', print: 'PRINT', package: 'PACKAGE', mart: 'PACKAGE'
          }
          const orderType = catMap[merchantInfo.category?.toLowerCase()] || 'FOOD'
          cartStore.setOrderType(orderType)
          cartStore.setMerchantName(merchantInfo.name || '')
        } else {
          setError(json.message || "Failed to load merchant data")
        }
      } catch (err) {
        console.error("Error loading merchant:", err)
        setError("Connection issue or server error occurred")
      } finally {
        setIsLoading(false)
      }
    }
    fetchMerchantData()
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params.id])

  const addToCart = (item: MenuItem) => {
    // Convert local MenuItem to global MenuItem shape
    const globalItem = {
      id: item.id,
      merchantId: params.id,
      name: item.name,
      description: item.description,
      price: item.price,
      image: item.image,
      category: item.category,
      isAvailable: item.isAvailable,
      createdAt: new Date(),
      updatedAt: new Date(),
    }
    cartStore.addItem(globalItem, 1)
  }

  const removeFromCart = (itemId: string) => {
    const existing = cartStore.items.find((ci) => ci.menuItem.id === itemId)
    if (existing && existing.quantity > 1) {
      cartStore.updateQuantity(itemId, existing.quantity - 1)
    } else {
      cartStore.removeItem(itemId)
    }
  }

  const getCartTotal = () => cartStore.subtotal
  const getCartCount = () => cartStore.totalItems

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#F5F5F5] pb-24">
        {/* Static Header */}
        <header className="sticky top-0 z-50 bg-white border-b border-[#E0E0E0] shadow-sm">
          <div className="max-w-5xl mx-auto flex items-center gap-4 px-6 py-3">
            <Link href="/merchants" className="text-[#FF6B00]">
              <ChevronLeft className="w-6 h-6" />
            </Link>
            <div className="h-5 w-32 bg-gray-200 rounded animate-pulse" />
          </div>
        </header>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 mt-4 space-y-4">
          {/* Banner Skeleton */}
          <div className="w-full h-48 md:h-64 bg-gray-200 rounded-2xl animate-pulse" />

          {/* Info Skeleton */}
          <div className="bg-white rounded-2xl p-5 space-y-3 shadow-sm border border-gray-100">
            <div className="w-1/3 h-6 bg-gray-200 rounded animate-pulse" />
            <div className="w-1/4 h-4 bg-gray-200 rounded animate-pulse" />
            <div className="flex gap-4 pt-4 border-t border-gray-200">
              <div className="w-24 h-4 bg-gray-200 rounded animate-pulse" />
              <div className="w-32 h-4 bg-gray-200 rounded animate-pulse" />
            </div>
          </div>

          {/* Tabs Skeleton */}
          <div className="bg-white rounded-t-2xl flex border-b border-gray-200">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex-1 py-4 flex justify-center">
                <div className="w-16 h-4 bg-gray-200 rounded animate-pulse" />
              </div>
            ))}
          </div>

          {/* Menu items Skeleton */}
          <div className="bg-white rounded-b-2xl p-5 space-y-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="flex gap-4 py-2 border-b border-gray-50 last:border-0">
                <div className="w-20 h-20 bg-gray-200 rounded-lg animate-pulse shrink-0" />
                <div className="flex-1 space-y-2">
                  <div className="w-1/2 h-4 bg-gray-200 rounded animate-pulse" />
                  <div className="w-3/4 h-3 bg-gray-200 rounded animate-pulse" />
                  <div className="w-1/4 h-4 bg-gray-200 rounded animate-pulse" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  if (error || !merchant) {
    return (
      <div className="min-h-screen bg-[#F5F5F5] flex flex-col items-center justify-center p-4">
        <span className="text-4xl mb-3">⚠️</span>
        <h2 className="text-base font-semibold text-[#1A1A1A]">Merchant Not Found</h2>
        <p className="text-sm text-[#6B7280] mt-1 text-center max-w-xs">{error || "An error occurred while loading data"}</p>
        <Link href="/merchants" className="mt-4 text-[#FF6B00] font-medium text-sm hover:underline">
          Back to Merchant List
        </Link>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#F5F5F5] pb-24">
      {/* ============ HEADER — edge-to-edge ============ */}
      <header className="sticky top-0 z-50 bg-white border-b border-[#E0E0E0] shadow-sm">
        <div className="max-w-5xl mx-auto flex items-center gap-4 px-6 py-3">
          <Link href="/merchants" className="text-[#FF6B00]">
            <ChevronLeft className="w-6 h-6" />
          </Link>
          <h1 className="text-lg font-semibold text-[#1A1A1A] flex-1 truncate">
            {merchant.name}
          </h1>
          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => {
                // Toggle merchant wishlist
                toggleMerchant(merchant.id, user?.id);
              }}
              className="relative text-gray-500 hover:text-red-500 transition-colors"
            >
              <Heart
                className={`w-5 h-5 transition-colors ${
                  isMerchantWishlisted(merchant.id)
                    ? "text-red-500 fill-red-500"
                    : ""
                }`}
              />
            </Button>
            <Button variant="ghost" size="icon">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
              </svg>
            </Button>
          </div>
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
          <svg className="absolute right-6 top-[20%] opacity-15" width="32" height="32" viewBox="0 0 32 32">
            <circle cx="4" cy="4" r="2.5" fill="#FF6B00" /><circle cx="16" cy="4" r="2.5" fill="#FF6B00" /><circle cx="28" cy="4" r="2.5" fill="#FF6B00" />
            <circle cx="4" cy="16" r="2.5" fill="#FF6B00" /><circle cx="16" cy="16" r="2.5" fill="#FF6B00" /><circle cx="28" cy="16" r="2.5" fill="#FF6B00" />
            <circle cx="4" cy="28" r="2.5" fill="#FF6B00" /><circle cx="16" cy="28" r="2.5" fill="#FF6B00" /><circle cx="28" cy="28" r="2.5" fill="#FF6B00" />
          </svg>
          <div className="absolute -left-8 top-[65%] w-24 h-24 rounded-full bg-[#FF6B00]/5" />
        </div>

        {/* ===== RIGHT decorative assets (lg only) ===== */}
        <div className="hidden lg:block fixed right-0 top-0 bottom-0 w-[calc((100vw-64rem)/2)] pointer-events-none select-none z-10" aria-hidden="true">
          <div className="absolute -right-10 top-[18%] w-36 h-36 rounded-full border-[3px] border-[#FF6B00]/12" />
          <div className="absolute right-16 top-[28%] w-8 h-8 rounded-full bg-[#FF6B00]/10" />
          <svg className="absolute left-8 top-[55%] opacity-15" width="44" height="44" viewBox="0 0 44 44">
            {[4, 14, 24, 34].map((cx) =>
              [4, 14, 24, 34].map((cy) => (
                <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="2" fill="#FF6B00" />
              ))
            )}
          </svg>
          <svg className="absolute right-8 top-[45%] opacity-10" width="36" height="36" viewBox="0 0 36 36">
            <polygon points="18,2 34,34 2,34" fill="none" stroke="#FF6B00" strokeWidth="2.5" />
          </svg>
          <div className="absolute -right-6 top-[70%] w-20 h-20 rounded-full bg-[#FF6B00]/5" />
        </div>

        {/* ============ CONSTRAINED CONTENT COLUMN ============ */}
        <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-20">

          {/* Merchant Hero Image */}
          <div className="mt-4 rounded-2xl overflow-hidden">
            <div className="relative h-48 md:h-64">
              <Image
                src={merchant.image}
                alt={merchant.name}
                fill
                className="object-cover"
              />
              {!merchant.isOpen && (
                <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                  <span className="bg-[#FF3B3B] text-white text-lg px-4 py-2 rounded-lg">
                    CLOSED
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Merchant Info */}
          <div className="bg-white rounded-2xl px-4 sm:px-6 py-4 mt-4">
            <div className="flex items-start gap-3">
              <div className="flex-1">
                <h1 className="text-xl font-bold text-[#1A1A1A]">{merchant.name}</h1>
                <p className="text-sm text-[#6B7280] mt-1">{merchant.type}</p>

                <div className="flex items-center gap-4 mt-3">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-[#FFB800] fill-[#FFB800]" />
                    <span className="text-sm font-medium text-[#1A1A1A]">{merchant.rating}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <MapPin className="w-4 h-4 text-[#9E9E9E]" />
                    <span className="text-sm text-[#6B7280]">{merchant.deliveryTime}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4 mt-4 pt-4 border-t border-[#E5E5E5]">
              <div className="text-sm">
                <span className="text-[#6B7280]">Delivery: </span>
                <span className="font-medium text-[#1A1A1A]">
                  Rp {merchant.deliveryFee.toLocaleString("id-ID")}
                </span>
              </div>
              <div className="text-sm">
                <span className="text-[#6B7280]">Min. Order: </span>
                <span className="font-medium text-[#1A1A1A]">
                  Rp {merchant.minOrder.toLocaleString("id-ID")}
                </span>
              </div>
            </div>
          </div>

          {/* Tab Menu */}
          <div className="bg-white sticky top-[52px] z-40 border-b border-[#E5E5E5] rounded-t-2xl mt-4">
            <div className="flex px-4 sm:px-6">
              {(["Menu", "Reviews", "Info"] as Tab[]).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`flex-1 py-3 text-sm font-medium text-center transition-colors relative ${activeTab === tab
                    ? "text-[#FF6B00]"
                    : "text-[#6B7280]"
                    }`}
                >
                  {tab}
                  {activeTab === tab && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#FF6B00]" />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Tab Content */}
          <div className="bg-white rounded-b-2xl px-4 sm:px-6 py-6 mb-24">
            {activeTab === "Menu" && (
              <div className="space-y-6">
                {menuCategories.map((category) => (
                  <div key={category.category}>
                    <h2 className="text-lg font-semibold text-[#1A1A1A] mb-3">
                      {category.category}
                    </h2>
                    <div className="divide-y divide-gray-100">
                      {category.items.map((item) => (
                        <div key={item.id} className={`py-3 flex gap-3 ${!item.isAvailable ? "opacity-60" : ""}`}>
                            <div className="relative w-20 h-20 rounded-lg overflow-hidden flex-shrink-0">
                              <Image
                                src={item.image}
                                alt={item.name}
                                fill
                                className="object-cover"
                              />
                              {!item.isAvailable && (
                                <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                                  <span className="text-white text-xs">Out of stock</span>
                                </div>
                              )}
                            </div>
                            <div className="flex-1 min-w-0">
                              <h3 className="font-semibold text-sm text-[#1A1A1A]">
                                {item.name}
                              </h3>
                              <p className="text-xs text-[#6B7280] mt-0.5 line-clamp-2">
                                {item.description}
                              </p>
                              <div className="flex items-center justify-between mt-2">
                                <span className="font-semibold text-sm text-[#FF6B00]">
                                  Rp {item.price.toLocaleString("id-ID")}
                                </span>
                                <div className="flex items-center gap-2">
                                  {item.isAvailable && (
                                    <Button
                                      variant="primary-orange"
                                      size="sm"
                                      onClick={() => addToCart(item)}
                                      className="h-8 w-8 p-0 rounded-full"
                                    >
                                      <Plus className="w-4 h-4" />
                                    </Button>
                                  )}
                                </div>
                              </div>
                            </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === "Reviews" && (
              <div className="space-y-4">
                <div className="flex items-center gap-4 py-4">
                  <div className="text-center">
                    <span className="text-3xl font-bold text-[#1A1A1A]">{merchant.rating}</span>
                    <div className="flex items-center justify-center gap-1 mt-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          className={`w-4 h-4 ${star <= Math.round(merchant.rating) ? "text-[#FFB800] fill-[#FFB800]" : "text-[#E5E5E5]"}`}
                        />
                      ))}
                    </div>
                    <span className="text-sm text-[#6B7280]">128 Reviews</span>
                  </div>
                </div>

                {mockReviews.map((review) => (
                  <Card key={review.id}>
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <span className="font-medium text-sm text-[#1A1A1A]">{review.userName}</span>
                        <span className="text-xs text-[#9E9E9E]">{review.date}</span>
                      </div>
                      <div className="flex items-center gap-1 mt-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            className={`w-3 h-3 ${star <= review.rating ? "text-[#FFB800] fill-[#FFB800]" : "text-[#E5E5E5]"}`}
                          />
                        ))}
                      </div>
                      <p className="text-sm text-[#6B7280] mt-2">{review.comment}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}

            {activeTab === "Info" && (
              <div className="space-y-4">
                <Card>
                  <CardContent className="p-4">
                    <h3 className="font-semibold text-sm text-[#1A1A1A] mb-2">Address</h3>
                    <p className="text-sm text-[#6B7280]">{merchant.address}</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4">
                    <h3 className="font-semibold text-sm text-[#1A1A1A] mb-2">Description</h3>
                    <p className="text-sm text-[#6B7280]">{merchant.description}</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4">
                    <h3 className="font-semibold text-sm text-[#1A1A1A] mb-2">Opening Hours</h3>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-[#00D9A5]" />
                      <span className="text-sm text-[#6B7280]">Open Daily, 08.00 - 22.00</span>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Cart Summary — fixed at bottom */}
      {cartStore.items.length > 0 && (
        <div className="fixed bottom-4 left-0 right-0 z-50">
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <div className="bg-white border border-[#E5E5E5] rounded-2xl shadow-lg px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-sm text-[#6B7280]">{getCartCount()} item</span>
                <span className="font-semibold text-[#1A1A1A]">
                  Rp {getCartTotal().toLocaleString("id-ID")}
                </span>
              </div>
              <Link href="/cart">
                <Button
                  variant="primary-orange"
                  className="flex items-center gap-2 px-6 py-5 text-base font-bold shadow-md transition-all active:scale-95"
                >
                  <ShoppingCart className="w-5 h-5" />
                  <span>{getCartCount()}</span>
                </Button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
