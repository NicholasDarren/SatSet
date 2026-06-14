"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Search, X, Clock, ArrowRight, Star, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { MainNavbar } from "@/components/layout"

interface SearchResult {
  id: string
  type: "merchant" | "menu"
  name: string
  description: string
  price?: number
  rating?: number
  typeLabel?: string
  image: string
}

const mockRecentSearches = [
  "Nasi goreng",
  "Kopi",
  "Bakso",
  "Ayam geprek",
]

const mockResults: SearchResult[] = [
  { id: "1", type: "merchant", name: "Warung Nusantara", description: "Indonesian traditional food", rating: 4.8, typeLabel: "Food", image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400" },
  { id: "2", type: "merchant", name: "Kopi Kita", description: "Specialty coffee drinks", rating: 4.6, typeLabel: "Beverages", image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400" },
  { id: "3", type: "menu", name: "Nasi Goreng Spesial", description: "Fried rice served with egg, chicken, and vegetables", price: 25000, typeLabel: "Food", image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400" },
  { id: "4", type: "menu", name: "Mie Goreng Jawa", description: "Fried noodles with Javanese specialty spices", price: 22000, typeLabel: "Food", image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400" },
  { id: "5", type: "menu", name: "Es Teh Manis", description: "Fresh iced sweet tea", price: 5000, typeLabel: "Beverages", image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400" },
  { id: "6", type: "merchant", name: "Bakso Mantap", description: "Meatballs and chicken noodles", rating: 4.9, typeLabel: "Food", image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400" },
  { id: "7", type: "menu", name: "Kopi Hitam", description: "Strong black coffee", price: 8000, typeLabel: "Beverages", image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400" },
  { id: "8", type: "merchant", name: "Toko Serba Ada", description: "Daily convenience store items", rating: 4.5, typeLabel: "Items", image: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=400" },
]

export default function SearchPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [recentSearches, setRecentSearches] = useState(mockRecentSearches)
  const [searchResults, setSearchResults] = useState<SearchResult[]>([])
  const [hasSearched, setHasSearched] = useState(false)

  const handleSearch = (query: string) => {
    setSearchQuery(query)
    if (query.trim()) {
      setHasSearched(true)
      const results = mockResults.filter(
        (result) =>
          result.name.toLowerCase().includes(query.toLowerCase()) ||
          result.description.toLowerCase().includes(query.toLowerCase())
      )
      setSearchResults(results)
    } else {
      setHasSearched(false)
      setSearchResults([])
    }
  }

  const handleClearSearch = () => {
    setSearchQuery("")
    setHasSearched(false)
    setSearchResults([])
  }

  const handleRecentSearchClick = (search: string) => {
    handleSearch(search)
  }

  const removeRecentSearch = (search: string, e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setRecentSearches((prev) => prev.filter((s) => s !== search))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim() && !recentSearches.includes(searchQuery.trim())) {
      setRecentSearches((prev) => [searchQuery.trim(), ...prev.slice(0, 4)])
    }
  }

  const merchantResults = searchResults.filter((r) => r.type === "merchant")
  const menuResults = searchResults.filter((r) => r.type === "menu")

  return (
    <div className="min-h-screen bg-[#F5F5F5] pb-20 md:pb-28">
      {/* ============ HEADER — border goes edge-to-edge ============ */}
      <header className="sticky top-0 z-50 bg-white border-b border-[#E0E0E0] shadow-sm">
        <div className="max-w-5xl mx-auto px-6 py-3 flex items-center gap-3">
          <Link href="/home" className="text-[#FF6B00] shrink-0">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </Link>
          <form onSubmit={handleSubmit} className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9E9E9E]" />
            <Input
              type="text"
              placeholder="Search food, beverages, items..."
              value={searchQuery}
              onChange={(e) => handleSearch(e.target.value)}
              className="pl-10 pr-10 bg-[#FAFAFA] border-0 animate-fade-in"
              autoFocus
            />
            {searchQuery && (
              <button
                type="button"
                onClick={handleClearSearch}
                className="absolute right-3 top-1/2 -translate-y-1/2"
              >
                <X className="w-4 h-4 text-[#9E9E9E]" />
              </button>
            )}
          </form>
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
          <section className="py-6">
            {!hasSearched && (
              <div className="space-y-6">
                {recentSearches.length > 0 && (
                  <div className="bg-white p-6 rounded-2xl border border-[#E5E5E5] shadow-sm">
                    <div className="flex items-center justify-between mb-3 border-b border-gray-100 pb-2">
                      <h2 className="text-sm font-semibold text-[#1A1A1A]">Recent Searches</h2>
                    </div>
                    <div className="space-y-1">
                      {recentSearches.map((search) => (
                        <div
                          key={search}
                          className="flex items-center justify-between py-2.5 cursor-pointer hover:bg-gray-50 px-2 rounded-lg transition-colors"
                          onClick={() => handleRecentSearchClick(search)}
                        >
                          <div className="flex items-center gap-3">
                            <Clock className="w-4 h-4 text-[#9E9E9E]" />
                            <span className="text-sm text-[#1A1A1A]">{search}</span>
                          </div>
                          <button
                            onClick={(e) => removeRecentSearch(search, e)}
                            className="text-[#9E9E9E] hover:text-[#6B7280] p-1"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="bg-white p-6 rounded-2xl border border-[#E5E5E5] shadow-sm">
                  <h2 className="text-sm font-semibold text-[#1A1A1A] mb-3">Popular</h2>
                  <div className="flex flex-wrap gap-2">
                    {["Nasi Goreng", "Mie Goreng", "Kopi", "Es Teh", "Ayam Geprek", "Bakso", "Sate", "Jus"].map((popular) => (
                      <button
                        key={popular}
                        onClick={() => handleRecentSearchClick(popular)}
                        className="px-3.5 py-1.5 bg-[#FAFAFA] rounded-full text-sm text-[#1A1A1A] hover:bg-[#FF6B00]/10 hover:text-[#FF6B00] transition-colors"
                      >
                        {popular}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="bg-white p-6 rounded-2xl border border-[#E5E5E5] shadow-sm">
                  <h2 className="text-sm font-semibold text-[#1A1A1A] mb-3">Categories</h2>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {[
                      { name: "Food", icon: "🍜", color: "bg-orange-50 hover:bg-orange-100" },
                      { name: "Beverages", icon: "🧋", color: "bg-blue-50 hover:bg-blue-100" },
                      { name: "Items", icon: "🛒", color: "bg-green-50 hover:bg-green-100" },
                      { name: "Print", icon: "🖨️", color: "bg-purple-50 hover:bg-purple-100" },
                    ].map((category) => (
                      <Link
                        key={category.name}
                        href="/merchants"
                        className={`${category.color} rounded-xl p-4 flex items-center justify-center flex-col gap-2 transition-all hover:scale-105 active:scale-95 shadow-sm text-center`}
                      >
                        <span className="text-3xl">{category.icon}</span>
                        <span className="font-bold text-sm text-[#1A1A1A]">{category.name}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {hasSearched && (
              <div>
                {searchResults.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-12 bg-white rounded-2xl border border-dashed border-gray-300">
                    <svg className="w-24 h-24 text-[#E5E5E5]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                    <h3 className="text-lg font-semibold text-[#1A1A1A] mt-4">No Results Found</h3>
                    <p className="text-sm text-[#6B7280] mt-1 text-center">
                      Try another keyword or<br />check spelling
                    </p>
                    <Button
                      variant="primary-orange"
                      className="mt-4"
                      onClick={handleClearSearch}
                    >
                      Try Again
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {merchantResults.length > 0 && (
                      <div>
                        <h2 className="text-sm font-bold text-[#1A1A1A] mb-3">
                          Merchants ({merchantResults.length})
                        </h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {merchantResults.map((result) => (
                            <Link key={result.id} href={`/merchants/${result.id}`}>
                              <Card className="hover:shadow-md transition-shadow bg-white">
                                <CardContent className="p-3 flex gap-3">
                                  <div className="relative w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
                                    <Image
                                      src={result.image}
                                      alt={result.name}
                                      fill
                                      className="object-cover"
                                    />
                                  </div>
                                  <div className="flex-1 min-w-0">
                                    <h3 className="font-semibold text-sm text-[#1A1A1A] truncate">
                                      {result.name}
                                    </h3>
                                    <p className="text-xs text-[#6B7280] mt-0.5 truncate">
                                      {result.description}
                                    </p>
                                    <div className="flex items-center gap-3 mt-1">
                                      <div className="flex items-center gap-1">
                                        <Star className="w-3 h-3 text-[#FFB800] fill-[#FFB800]" />
                                        <span className="text-xs text-[#1A1A1A]">{result.rating}</span>
                                      </div>
                                      <span className="text-xs text-[#9E9E9E]">•</span>
                                      <span className="text-xs text-[#9E9E9E]">{result.typeLabel}</span>
                                    </div>
                                  </div>
                                  <ArrowRight className="w-4 h-4 text-[#9E9E9E] self-center" />
                                </CardContent>
                              </Card>
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}

                    {menuResults.length > 0 && (
                      <div>
                        <h2 className="text-sm font-bold text-[#1A1A1A] mb-3">
                          Menu ({menuResults.length})
                        </h2>
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                          {menuResults.map((result) => (
                            <Card key={result.id} className="overflow-hidden bg-white hover:shadow-md transition-shadow">
                              <div className="relative h-28">
                                <Image
                                  src={result.image}
                                  alt={result.name}
                                  fill
                                  className="object-cover rounded-t-lg"
                                />
                              </div>
                              <CardContent className="p-3">
                                <h3 className="font-semibold text-sm text-[#1A1A1A] truncate">
                                  {result.name}
                                </h3 >
                                <p className="text-xs text-[#6B7280] mt-0.5 truncate">
                                  {result.description}
                                </p>
                                <div className="flex items-center justify-between mt-2 pt-2 border-t border-gray-50">
                                  <span className="font-semibold text-sm text-[#FF6B00]">
                                    Rp {result.price?.toLocaleString("id-ID")}
                                  </span>
                                  <span className="text-xs text-[#9E9E9E]">{result.typeLabel}</span>
                                </div>
                              </CardContent>
                            </Card>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </section>
        </div>
      </div>

      <MainNavbar activeTab="search" />
    </div>
  )
}
