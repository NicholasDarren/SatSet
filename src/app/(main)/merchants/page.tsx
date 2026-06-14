"use client"

import { Suspense, useState } from "react"
import { useSearchParams } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { Search, SlidersHorizontal, Star, MapPin, X, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { MainNavbar } from "@/components/layout"

type Category = "All" | "Food" | "Beverages" | "Items" | "Print"
type SortOption = "Nearest" | "Highest Rating" | "Promo"

interface Merchant {
  id: string
  name: string
  type: Category
  rating: number
  deliveryFee: number
  minOrder: number
  image: string
  isOpen: boolean
  promo?: string
}

const mockMerchants: Merchant[] = [
  { id: "1", name: "Warung Nusantara", type: "Food", rating: 4.8, deliveryFee: 5000, minOrder: 15000, image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400", isOpen: true, promo: "10% Off" },
  { id: "2", name: "Kopi Kita", type: "Beverages", rating: 4.6, deliveryFee: 5000, minOrder: 10000, image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400", isOpen: true },
  { id: "3", name: "Toko Serba Ada", type: "Items", rating: 4.5, deliveryFee: 8000, minOrder: 25000, image: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=400", isOpen: true, promo: "Free Delivery" },
  { id: "4", name: "Print Quick", type: "Print", rating: 4.7, deliveryFee: 8000, minOrder: 5000, image: "https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?w=400", isOpen: false },
  { id: "5", name: "Bakso Mantap", type: "Food", rating: 4.9, deliveryFee: 12000, minOrder: 20000, image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400", isOpen: true },
  { id: "6", name: "Teh Manis", type: "Beverages", rating: 4.4, deliveryFee: 12000, minOrder: 8000, image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400", isOpen: true, promo: "Buy 1 Get 1" },
  { id: "7", name: "Nasi Goreng Mas Jo", type: "Food", rating: 4.3, deliveryFee: 5000, minOrder: 12000, image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400", isOpen: true },
  { id: "8", name: "Jus Segar", type: "Beverages", rating: 4.2, deliveryFee: 8000, minOrder: 10000, image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400", isOpen: true },
  { id: "9", name: "Geprek Bensu", type: "Food", rating: 4.7, deliveryFee: 8000, minOrder: 15000, image: "https://images.unsplash.com/photo-1562967914-608f82629710?w=400", isOpen: true },
  { id: "10", name: "Chatime", type: "Beverages", rating: 4.6, deliveryFee: 5000, minOrder: 12000, image: "https://images.unsplash.com/photo-1541658016709-82535e94bc69?w=400", isOpen: true, promo: "Buy 2 Get 1" },
  { id: "11", name: "Starbucks", type: "Beverages", rating: 4.8, deliveryFee: 12000, minOrder: 25000, image: "https://images.unsplash.com/photo-1541167760496-1628856ab772?w=400", isOpen: true },
  { id: "12", name: "Indomaret Point", type: "Items", rating: 4.5, deliveryFee: 5000, minOrder: 10000, image: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=400", isOpen: true },
  { id: "13", name: "Fotokopi Murah", type: "Print", rating: 4.4, deliveryFee: 8000, minOrder: 3000, image: "https://images.unsplash.com/photo-1562654501-a0ccc0fc3fb1?w=400", isOpen: true },
  { id: "14", name: "Sate Ayam Madura", type: "Food", rating: 4.6, deliveryFee: 12000, minOrder: 15000, image: "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=400", isOpen: true },
  { id: "15", name: "Ayam Keprabon", type: "Food", rating: 4.7, deliveryFee: 5000, minOrder: 15000, image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400", isOpen: true },
]

const categories: Category[] = ["All", "Food", "Beverages", "Items", "Print"]
const sortOptions: SortOption[] = ["Nearest", "Highest Rating", "Promo"]
const ratingFilters = [4, 4.5, 4.8]
const deliveryFeeFilters = [0, 5000, 10000]

function MerchantsContent() {
  const searchParams = useSearchParams()
  const categoryFromUrl = searchParams.get('category') as Category | null
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState<Category>(categoryFromUrl && categories.includes(categoryFromUrl as Category) ? categoryFromUrl as Category : "All")
  const [selectedRating, setSelectedRating] = useState<number | null>(null)
  const [selectedDeliveryFee, setSelectedDeliveryFee] = useState<number | null>(null)
  const [selectedSort, setSelectedSort] = useState<SortOption>("Nearest")
  const [showFilters, setShowFilters] = useState(false)
  const [visibleCount, setVisibleCount] = useState(6)

  const filteredMerchants = mockMerchants.filter((merchant) => {
    const matchesSearch = merchant.name.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === "All" || merchant.type === selectedCategory
    const matchesRating = selectedRating === null || merchant.rating >= selectedRating
    const matchesDeliveryFee = selectedDeliveryFee === null || merchant.deliveryFee <= selectedDeliveryFee
    return matchesSearch && matchesCategory && matchesRating && matchesDeliveryFee
  })

  const sortedMerchants = [...filteredMerchants].sort((a, b) => {
    switch (selectedSort) {
      case "Highest Rating":
        return b.rating - a.rating
      case "Promo":
        return (b.promo ? 1 : 0) - (a.promo ? 1 : 0)
      case "Nearest":
      default:
        return a.name.localeCompare(b.name)
    }
  })

  const visibleMerchants = sortedMerchants.slice(0, visibleCount)
  const hasMore = visibleCount < sortedMerchants.length

  const clearFilters = () => {
    setSelectedCategory("All")
    setSelectedRating(null)
    setSelectedDeliveryFee(null)
  }

  const hasActiveFilters = selectedCategory !== "All" || selectedRating !== null || selectedDeliveryFee !== null

  return (
    <div className="min-h-screen bg-[#F5F5F5] pb-20 md:pb-28">
      {/* ============ HEADER — border goes edge-to-edge ============ */}
      <header className="sticky top-0 z-50 bg-white border-b border-[#E0E0E0] shadow-sm">
        <div className="max-w-5xl mx-auto px-6 py-3">
          <div className="flex items-center justify-between gap-4 mb-3">
            <Link href="/home" className="text-[#FF6B00]">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </Link>
            <h1 className="text-lg font-semibold text-[#1A1A1A]">Merchants</h1>
            <div className="w-6" />
          </div>

          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9E9E9E]" />
            <Input
              type="text"
              placeholder="Search merchants..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-[#FAFAFA] border-0"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2"
              >
                <X className="w-4 h-4 text-[#9E9E9E]" />
              </button>
            )}
          </div>
        </div>
      </header>

      {/* ============ MAIN CONTENT AREA — with side decorations ============ */}
      <div className="relative">
        {/* ===== LEFT decorative assets (lg only) ===== */}
        <div className="hidden lg:block fixed left-0 top-0 bottom-0 w-[calc((100vw-64rem)/2)] pointer-events-none select-none z-10" aria-hidden="true">
          {/* Large circle — half clipped on left */}
          <div className="absolute -left-16 top-[30%] w-44 h-44 rounded-full border-[3px] border-[#FF6B00]/15" />
          {/* Striped diagonal lines */}
          <svg className="absolute left-6 top-[50%] opacity-20" width="70" height="100" viewBox="0 0 70 100">
            {[0, 10, 20, 30, 40, 50, 60, 70, 80, 90].map((y) => (
              <line key={y} x1="0" y1={y} x2="60" y2={y + 12} stroke="#FF6B00" strokeWidth="2.5" />
            ))}
          </svg>
          {/* Small filled dot */}
          <div className="absolute left-12 top-[25%] w-5 h-5 rounded-full bg-[#FF6B00]/15" />
          {/* Dot grid */}
          <svg className="absolute right-6 top-[20%] opacity-15" width="32" height="32" viewBox="0 0 32 32">
            <circle cx="4" cy="4" r="2.5" fill="#FF6B00" />
            <circle cx="16" cy="4" r="2.5" fill="#FF6B00" />
            <circle cx="28" cy="4" r="2.5" fill="#FF6B00" />
            <circle cx="4" cy="16" r="2.5" fill="#FF6B00" />
            <circle cx="16" cy="16" r="2.5" fill="#FF6B00" />
            <circle cx="28" cy="16" r="2.5" fill="#FF6B00" />
            <circle cx="4" cy="28" r="2.5" fill="#FF6B00" />
            <circle cx="16" cy="28" r="2.5" fill="#FF6B00" />
            <circle cx="28" cy="28" r="2.5" fill="#FF6B00" />
          </svg>
          {/* Second circle lower */}
          <div className="absolute -left-8 top-[65%] w-24 h-24 rounded-full bg-[#FF6B00]/5" />
        </div>

        {/* ===== RIGHT decorative assets (lg only) ===== */}
        <div className="hidden lg:block fixed right-0 top-0 bottom-0 w-[calc((100vw-64rem)/2)] pointer-events-none select-none z-10" aria-hidden="true">
          {/* Large ring */}
          <div className="absolute -right-10 top-[18%] w-36 h-36 rounded-full border-[3px] border-[#FF6B00]/12" />
          {/* Filled accent circle */}
          <div className="absolute right-16 top-[28%] w-8 h-8 rounded-full bg-[#FF6B00]/10" />
          {/* Dot grid */}
          <svg className="absolute left-8 top-[55%] opacity-15" width="44" height="44" viewBox="0 0 44 44">
            {[4, 14, 24, 34].map((cx) =>
              [4, 14, 24, 34].map((cy) => (
                <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="2" fill="#FF6B00" />
              ))
            )}
          </svg>
          {/* Triangle */}
          <svg className="absolute right-8 top-[45%] opacity-10" width="36" height="36" viewBox="0 0 36 36">
            <polygon points="18,2 34,34 2,34" fill="none" stroke="#FF6B00" strokeWidth="2.5" />
          </svg>
          {/* Lower filled circle */}
          <div className="absolute -right-6 top-[70%] w-20 h-20 rounded-full bg-[#FF6B00]/5" />
        </div>

        {/* ============ CONSTRAINED CONTENT COLUMN ============ */}
        <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-20">
          {/* Filter & Sort Section */}
          <section className="bg-white rounded-2xl p-4 border border-[#E5E5E5] mt-6 shadow-sm">
            <div className="flex items-center justify-between gap-4">
              {/* Filter Button */}
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center gap-2"
              >
                <SlidersHorizontal className="w-4 h-4" />
                Filter
                {hasActiveFilters && (
                  <span className="w-2 h-2 bg-[#FF6B00] rounded-full" />
                )}
              </Button>

              {/* Sort Dropdown */}
              <div className="relative">
                <select
                  value={selectedSort}
                  onChange={(e) => setSelectedSort(e.target.value as SortOption)}
                  className="appearance-none bg-white border border-[#E5E5E5] rounded-lg px-3 py-2 pr-8 text-sm text-[#1A1A1A] cursor-pointer"
                >
                  {sortOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
                <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9E9E9E] pointer-events-none" />
              </div>
            </div>

            {/* Expanded Filters */}
            {showFilters && (
              <div className="mt-4 space-y-4 pt-4 border-t border-[#E5E5E5]">
                {/* Category Filter */}
                <div>
                  <h3 className="text-sm font-medium text-[#1A1A1A] mb-2">Category</h3>
                  <div className="flex flex-wrap gap-2">
                    {categories.map((category) => (
                      <button
                        key={category}
                        onClick={() => setSelectedCategory(category)}
                        className={`px-3 py-1.5 rounded-full text-sm transition-colors ${selectedCategory === category
                            ? "bg-[#FF6B00] text-white"
                            : "bg-[#FAFAFA] text-[#1A1A1A] hover:bg-[#E5E5E5]"
                          }`}
                      >
                        {category}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Rating Filter */}
                <div>
                  <h3 className="text-sm font-medium text-[#1A1A1A] mb-2">Rating</h3>
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => setSelectedRating(null)}
                      className={`px-3 py-1.5 rounded-full text-sm transition-colors ${selectedRating === null
                          ? "bg-[#FF6B00] text-white"
                          : "bg-[#FAFAFA] text-[#1A1A1A] hover:bg-[#E5E5E5]"
                        }`}
                    >
                      All
                    </button>
                    {ratingFilters.map((rating) => (
                      <button
                        key={rating}
                        onClick={() => setSelectedRating(rating)}
                        className={`px-3 py-1.5 rounded-full text-sm flex items-center gap-1 transition-colors ${selectedRating === rating
                            ? "bg-[#FF6B00] text-white"
                            : "bg-[#FAFAFA] text-[#1A1A1A] hover:bg-[#E5E5E5]"
                          }`}
                      >
                        <Star className="w-3 h-3 fill-current" />
                        {rating}+
                      </button>
                    ))}
                  </div>
                </div>

                {/* Delivery Fee Filter */}
                <div>
                  <h3 className="text-sm font-medium text-[#1A1A1A] mb-2">Delivery Fee</h3>
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => setSelectedDeliveryFee(null)}
                      className={`px-3 py-1.5 rounded-full text-sm transition-colors ${selectedDeliveryFee === null
                          ? "bg-[#FF6B00] text-white"
                          : "bg-[#FAFAFA] text-[#1A1A1A] hover:bg-[#E5E5E5]"
                        }`}
                    >
                      All
                    </button>
                    {deliveryFeeFilters.map((fee) => (
                      <button
                        key={fee}
                        onClick={() => setSelectedDeliveryFee(fee)}
                        className={`px-3 py-1.5 rounded-full text-sm transition-colors ${selectedDeliveryFee === fee
                            ? "bg-[#FF6B00] text-white"
                            : "bg-[#FAFAFA] text-[#1A1A1A] hover:bg-[#E5E5E5]"
                          }`}
                      >
                        {fee === 0 ? "Free" : `Max Rp ${fee.toLocaleString("id-ID")}`}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Clear Filters */}
                {hasActiveFilters && (
                  <button
                    onClick={clearFilters}
                    className="text-sm text-[#FF6B00] font-medium"
                  >
                    Reset Filters
                  </button>
                )}
              </div>
            )}
          </section>

          {/* Merchant Grid */}
          <section className="py-6">
            <div className="flex items-center justify-between mb-4">
              <p className="text-sm text-[#6B7280]">
                {sortedMerchants.length} merchants found
              </p>
            </div>

            {sortedMerchants.length === 0 ? (
              /* Empty State */
              <div className="flex flex-col items-center justify-center py-12 bg-white rounded-2xl border border-dashed border-gray-300">
                <svg className="w-24 h-24 text-[#E5E5E5]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
                <h3 className="text-lg font-semibold text-[#1A1A1A] mt-4">No merchants found</h3>
                <p className="text-sm text-[#6B7280] mt-1">Try changing the filters or search keyword</p>
                <Button variant="primary-orange" className="mt-4" onClick={clearFilters}>
                  Reset Filters
                </Button>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {visibleMerchants.map((merchant) => (
                    <Link key={merchant.id} href={`/merchants/${merchant.id}`}>
                      <Card className="overflow-hidden bg-white hover:shadow-md transition-shadow">
                        <div className="relative h-32 md:h-40">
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
                          {merchant.promo && (
                            <span className="absolute top-2 left-2 bg-[#FF6B00] text-white text-xs px-2 py-0.5 rounded">
                              {merchant.promo}
                            </span>
                          )}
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
                            <span className="text-xs text-[#9E9E9E]">•</span>
                            <span className="text-xs text-[#9E9E9E]">
                              Min Rp {merchant.minOrder.toLocaleString("id-ID")}
                            </span>
                          </div>
                        </CardContent>
                      </Card>
                    </Link>
                  ))}
                </div>

                {/* Load More */}
                {hasMore && (
                  <div className="flex justify-center mt-6">
                    <Button
                      variant="outline"
                      onClick={() => setVisibleCount((prev) => prev + 4)}
                      className="px-8 bg-white hover:bg-gray-50"
                    >
                      Load More
                    </Button>
                  </div>
                )}
              </>
            )}
          </section>
        </div>
      </div>

      {/* Bottom Navigation */}
      <MainNavbar activeTab="merchants" />
    </div>
  )
}

export default function MerchantsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#F5F5F5] flex items-center justify-center"><div className="w-10 h-10 border-4 border-[#FF6B00] border-t-transparent rounded-full animate-spin" /></div>}>
      <MerchantsContent />
    </Suspense>
  )
}
