"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Calendar, ChevronRight, Package, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar } from "@/components/ui/avatar"
import { MainNavbar } from "@/components/layout"
import { useAuthStore } from "@/store"

// Types
interface OrderItem {
  name: string
  quantity: number
  price: number
}

interface Order {
  id: string
  orderNumber: string
  date: string
  time: string
  merchantName: string
  merchantImage: string
  status: "ACTIVE" | "COMPLETED" | "CANCELLED" | "PROCESSING"
  total: number
  items: OrderItem[]
  createdAt: string
}

type TabType = "ALL" | "ACTIVE" | "COMPLETED" | "CANCELLED"

export default function OrdersPage() {
  const [activeTab, setActiveTab] = useState<TabType>("ALL")
  const [refreshing, setRefreshing] = useState(false)
  const { user } = useAuthStore()
  const [dbOrders, setDbOrders] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!user?.id) return

    const fetchOrders = async () => {
      try {
        setLoading(true)
        const res = await fetch(`/api/orders?userId=${user.id}`)
        const json = await res.json()
        if (json.success) {
          setDbOrders(json.data.orders || [])
        }
      } catch (err) {
        console.error("Failed to fetch database orders:", err)
      } finally {
        setLoading(false)
      }
    }

    fetchOrders()
  }, [user?.id, refreshing])

  // Convert db orders to the display format
  const allOrders: Order[] = dbOrders.map((o) => {
    const date = new Date(o.createdAt)
    const statusMap: Record<string, Order["status"]> = {
      PENDING: "ACTIVE",
      CONFIRMED: "ACTIVE",
      PREPARING: "ACTIVE",
      PICKED_UP: "ACTIVE",
      ON_THE_WAY: "ACTIVE",
      IN_TRANSIT: "ACTIVE",
      DELIVERED: "COMPLETED",
      CANCELLED: "CANCELLED",
    }
    
    // Extract item names or fallback to a custom name
    const orderItemsMapped = o.items && o.items.length > 0 
      ? o.items.map((item: any) => ({
          name: item.menuItem?.name || item.name || "Item",
          quantity: item.quantity,
          price: item.price
        }))
      : [{ name: o.notes || "Custom Item", quantity: 1, price: o.total }]

    return {
      id: o.id,
      orderNumber: o.orderNumber,
      date: date.toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" }),
      time: `${date.getHours().toString().padStart(2, "0")}:${date.getMinutes().toString().padStart(2, "0")}`,
      merchantName: o.merchant?.name || "Custom Order",
      merchantImage: o.merchant?.image || "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400",
      status: statusMap[o.status] || "PROCESSING",
      total: o.total,
      items: orderItemsMapped,
      createdAt: o.createdAt,
    }
  })


  const tabs: { id: TabType; label: string; count: number }[] = [
    { id: "ALL", label: "All", count: allOrders.length },
    { id: "ACTIVE", label: "Active", count: allOrders.filter((o) => o.status === "ACTIVE").length },
    { id: "COMPLETED", label: "Completed", count: allOrders.filter((o) => o.status === "COMPLETED").length },
    { id: "CANCELLED", label: "Cancelled", count: allOrders.filter((o) => o.status === "CANCELLED").length },
  ]

  const filteredOrders = allOrders.filter((order) => {
    switch (activeTab) {
      case "ACTIVE":
        return order.status === "ACTIVE"
      case "COMPLETED":
        return order.status === "COMPLETED"
      case "CANCELLED":
        return order.status === "CANCELLED"
      default:
        return true
    }
  }).sort((a, b) => {
    // 1. Sort by ACTIVE status first (ACTIVE orders on top)
    if (a.status === "ACTIVE" && b.status !== "ACTIVE") {
      return -1
    }
    if (a.status !== "ACTIVE" && b.status === "ACTIVE") {
      return 1
    }
    // 2. Sort by createdAt descending (newest first)
    const timeA = new Date(a.createdAt).getTime()
    const timeB = new Date(b.createdAt).getTime()
    return timeB - timeA
  })

  const handleRefresh = async () => {
    setRefreshing(true)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500))
    setRefreshing(false)
  }

  const getStatusBadge = (status: Order["status"]) => {
    switch (status) {
      case "ACTIVE":
        return <Badge variant="warning">Active</Badge>
      case "COMPLETED":
        return <Badge variant="success">Completed</Badge>
      case "CANCELLED":
        return <Badge variant="error">Cancelled</Badge>
      default:
        return <Badge variant="muted">{status}</Badge>
    }
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(amount)
  }

  return (
    <div className="min-h-screen bg-[#F5F5F5] pb-20 md:pb-28">
      {/* ============ HEADER — border goes edge-to-edge ============ */}
      <header className="sticky top-0 z-50 bg-white border-b border-[#E0E0E0] shadow-sm">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center gap-4">
          <Link href="/home" className="text-[#FF6B00]">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </Link>
          <h1 className="text-lg font-semibold text-[#1A1A1A]">My Orders</h1>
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
          {/* Tab Filter */}
          <div className="bg-white rounded-2xl border border-[#E5E5E5] px-4 mt-6 shadow-sm">
            <div className="flex gap-2 overflow-x-auto scrollbar-hide">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 py-3 text-sm font-semibold whitespace-nowrap transition-colors border-b-2 ${activeTab === tab.id
                    ? "border-[#FF6B00] text-[#FF6B00]"
                    : "border-transparent text-[#6B7280] hover:text-[#1A1A1A]"
                    }`}
                >
                  {tab.label}
                  <span className={`ml-1.5 text-xs ${activeTab === tab.id ? "text-[#FF6B00]" : "text-[#9E9E9E]"
                    }`}>
                    {tab.count}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Pull to Refresh Indicator */}
          {refreshing && (
            <div className="flex items-center justify-center py-4">
              <div className="w-6 h-6 border-2 border-[#FF6B00] border-t-transparent rounded-full animate-spin" />
            </div>
          )}

          {/* Order List */}
          <div className="py-6 space-y-4">
            {filteredOrders.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-16 bg-white rounded-2xl border border-dashed border-gray-300">
                <div className="w-20 h-20 rounded-full bg-[#FFF3EB] flex items-center justify-center mb-4">
                  <Package className="w-10 h-10 text-[#FF6B00]" />
                </div>
                <h3 className="text-lg font-semibold text-[#1A1A1A] mb-2">No orders</h3>
                <p className="text-sm text-[#6B7280] text-center mb-6 px-4">
                  {activeTab === "ALL"
                    ? "You don't have any orders yet"
                    : activeTab === "ACTIVE"
                      ? "No active orders"
                      : activeTab === "COMPLETED"
                        ? "No completed orders yet"
                        : "No cancelled orders"}
                </p>
                {activeTab !== "COMPLETED" && activeTab !== "CANCELLED" && (
                  <Button variant="primary-orange">Order Now</Button>
                )}
              </div>
            ) : (
              <div className="flex flex-col gap-4">
                {filteredOrders.map((order) => (
                  <Link key={order.id} href={order.status === "COMPLETED" ? `/orders/${order.id}` : `/tracking/${order.id}`} className="block">
                    <Card className="overflow-hidden bg-white hover:shadow-md transition-shadow h-full flex flex-col">
                      <CardContent className="p-4 flex-1 flex flex-col">
                        {/* Order Header */}
                        <div className="flex items-center justify-between mb-3 pb-3 border-b border-gray-100">
                          <div className="flex items-center gap-2">
                            <div className="w-10 h-10 rounded-lg bg-[#E5E5E5] overflow-hidden flex-shrink-0">
                              <img
                                src={order.merchantImage}
                                alt={order.merchantName}
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <div>
                              <h3 className="font-semibold text-sm text-[#1A1A1A] truncate max-w-[120px] sm:max-w-[180px]">{order.merchantName}</h3>
                              <div className="flex items-center gap-1 text-[11px] text-[#6B7280]">
                                <Calendar className="w-3 h-3" />
                                <span>{order.date}</span>
                                <span className="text-[#E5E5E5]">•</span>
                                <span>{order.time}</span>
                              </div>
                            </div>
                          </div>
                          {getStatusBadge(order.status)}
                        </div>

                        {/* Order Number */}
                        <div className="text-xs text-[#9E9E9E] font-medium mb-3">
                          {order.orderNumber}
                        </div>

                        {/* Items Preview */}
                        <div className="text-sm text-[#6B7280] mb-4 flex-1">
                          {order.items.map((item) => item.name).join(", ")}
                          {order.items.length > 2 && (
                            <span className="text-[#9E9E9E]"> +{order.items.length - 2} others</span>
                          )}
                        </div>

                        {/* Footer */}
                        <div className="flex items-center justify-between pt-3 border-t border-[#E5E5E5] mt-auto">
                          <span className="text-base font-bold text-[#1A1A1A]">
                            {formatCurrency(order.total)}
                          </span>
                          <div className="flex items-center gap-1 text-[#FF6B00]">
                            <span className="text-xs font-semibold">
                              {order.status === "COMPLETED" ? "Details" : "Track"}
                            </span>
                            <ChevronRight className="w-4 h-4" />
                          </div>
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

      {/* Pull to Refresh Hint */}
      {!refreshing && filteredOrders.length > 0 && (
        <div className="text-center py-4">
          <p className="text-xs text-[#9E9E9E]">Pull down to refresh</p>
        </div>
      )}

      {/* Bottom Navigation */}
      <MainNavbar activeTab="orders" />
    </div>
  )
}