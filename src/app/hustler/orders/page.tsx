"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { MapPin, Navigation, Clock, DollarSign, Phone, Filter, ClipboardList, ChevronRight, Package, Power } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MainNavbar } from "@/components/layout"
import { useAuthStore } from "@/store"

type FilterTab = "all" | "active" | "completed"

function getTagColorClass(type: string): string {
  const normalizedType = type?.toUpperCase() || "";
  switch (normalizedType) {
    case "FOOD":
      return "bg-blue-50 text-blue-600 border border-blue-100 text-[10px] font-bold px-2 py-0.5 rounded uppercase";
    case "CUSTOM":
      return "bg-purple-50 text-purple-600 border border-purple-100 text-[10px] font-bold px-2 py-0.5 rounded uppercase";
    case "PRINT":
      return "bg-green-50 text-green-600 border border-green-100 text-[10px] font-bold px-2 py-0.5 rounded uppercase";
    case "BEVERAGES":
      return "bg-amber-50 text-amber-600 border border-amber-100 text-[10px] font-bold px-2 py-0.5 rounded uppercase";
    default:
      return "bg-gray-50 text-gray-500 border border-gray-100 text-[10px] font-bold px-2 py-0.5 rounded uppercase";
  }
}

export default function HustlerOrdersPage() {
  const router = useRouter()
  const { user, isHustlerMode, isOnline } = useAuthStore()
  const [activeTab, setActiveTab] = useState<FilterTab>("all")
  const [orders, setOrders] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (mounted && (!isHustlerMode || user?.role !== "hustler")) {
      router.push("/profile")
    }
  }, [mounted, isHustlerMode, user, router])

  // Check on mount if hustler has any active orders to auto-focus the active tab
  useEffect(() => {
    if (!user?.id) return
    fetch(`/api/orders?hustlerId=${user.id}`)
      .then((r) => r.json())
      .then((json) => {
        if (json.success && json.data?.orders?.length > 0) {
          const hasActive = json.data.orders.some(
            (o: any) => o.status !== "DELIVERED" && o.status !== "CANCELLED"
          )
          if (hasActive) {
            setActiveTab("active")
          }
        }
      })
      .catch((err) => console.error("Failed to check active orders for default tab:", err))
  }, [user?.id])

  useEffect(() => {
    if (!user?.id) return

    const fetchOrders = async () => {
      try {
        setLoading(true)
        const res = await fetch(`/api/orders?hustlerId=${user.id}`)
        const json = await res.json()
        const allHustlerOrders = json.success ? (json.data?.orders ?? []) : []
        if (activeTab === "all") {
          setOrders(allHustlerOrders)
        } else if (activeTab === "active") {
          setOrders(
            allHustlerOrders.filter(
              (o: any) => o.status !== "DELIVERED" && o.status !== "CANCELLED"
            )
          )
        } else if (activeTab === "completed") {
          setOrders(
            allHustlerOrders.filter(
              (o: any) => o.status === "DELIVERED" || o.status === "CANCELLED"
            )
          )
        }
      } catch (err) {
        console.error("Failed to fetch hustler orders:", err)
        setOrders([])
      } finally {
        setLoading(false)
      }
    }

    fetchOrders()
  }, [user?.id, activeTab])

  const handleAcceptOrder = async (orderId: string) => {
    if (!user?.id) return
    try {
      const res = await fetch(`/api/orders/${orderId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ hustlerId: user.id, status: "PREPARING" }),
      })
      const json = await res.json()
      if (json.success) {
        router.push(`/hustler/orders/${orderId}`)
      }
    } catch (err) {
      console.error("Failed to accept order:", err)
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status.toUpperCase()) {
      case "PENDING":
        return <Badge variant="warning">Tersedia</Badge>
      case "PREPARING":
      case "PICKED_UP":
      case "IN_TRANSIT":
        return <Badge variant="success">Aktif</Badge>
      case "DELIVERED":
        return <Badge variant="muted">Selesai</Badge>
      case "CANCELLED":
        return <Badge variant="error">Dibatalkan</Badge>
      default:
        return <Badge variant="default">{status}</Badge>
    }
  }

  if (!mounted || !isHustlerMode || user?.role !== "hustler") {
    return null
  }

  return (
    <div className="min-h-screen bg-[#F5F5F5] pb-20 md:pb-28">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white border-b border-[#E0E0E0] shadow-sm">
        <div className="max-w-5xl mx-auto px-6 py-4 space-y-4">
          <div className="flex items-center justify-between">
            <h1 className="text-xl font-bold text-gray-900">Pesanan Hustler</h1>
            <span className="text-[10px] font-bold bg-[#FF6B00]/10 text-[#FF6B00] px-3 py-1 rounded-full border border-[#FF6B00]/20 flex items-center gap-1 shadow-sm">
              <ClipboardList className="w-3.5 h-3.5" />
              Tugas Anda
            </span>
          </div>

          {/* Filter Tabs */}
          <div className="flex gap-2 overflow-x-auto scrollbar-hide">
            {(["all", "active", "completed"] as FilterTab[]).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-colors border shadow-sm ${
                  activeTab === tab
                    ? "bg-[#FF6B00] text-white border-[#FF6B00]"
                    : "bg-white text-gray-500 border-gray-200 hover:bg-gray-50"
                }`}
              >
                {tab === "all" && "Semua"}
                {tab === "active" && "Aktif"}
                {tab === "completed" && "Selesai"}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Main Content Area with side decorations */}
      <div className="relative">
        {/* Decorative elements */}
        <div className="hidden lg:block fixed left-0 top-0 bottom-0 w-[calc((100vw-64rem)/2)] pointer-events-none select-none z-10" aria-hidden="true">
          <div className="absolute -left-16 top-[30%] w-44 h-44 rounded-full border-[3px] border-[#FF6B00]/15" />
          <div className="absolute left-12 top-[25%] w-5 h-5 rounded-full bg-[#FF6B00]/15" />
        </div>
        <div className="hidden lg:block fixed right-0 top-0 bottom-0 w-[calc((100vw-64rem)/2)] pointer-events-none select-none z-10" aria-hidden="true">
          <div className="absolute -right-10 top-[18%] w-36 h-36 rounded-full border-[3px] border-[#FF6B00]/12" />
          <div className="absolute right-16 top-[28%] w-8 h-8 rounded-full bg-[#FF6B00]/10" />
        </div>

        {/* Orders List */}
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 relative z-20">
          <div className="space-y-4">
            {loading ? (
              <div className="flex flex-col items-center justify-center py-20 bg-white rounded-3xl border border-[#E5E5E5] shadow-sm">
                <div className="w-8 h-8 border-4 border-[#FF6B00] border-t-transparent rounded-full animate-spin mb-3" />
                <p className="text-xs text-gray-500 font-semibold">Memuat data pesanan...</p>
              </div>
            ) : (
              <>
                {orders.map((order) => {
                  const orderType = order.merchant?.type || "CUSTOM"
                  const customerName = order.customer?.name || "Customer"
                  const deliveryFee = order.deliveryFee || 0
                  const total = order.total || 0
                  const addressStr = order.deliveryAddress || ""
                  
                  let deliveryZone = ""
                  let deliveryPlace = ""
                  if (addressStr.startsWith("Zona ")) {
                    const parts = addressStr.substring(5).split(" — ")
                    deliveryZone = parts[0] || ""
                    deliveryPlace = parts[1] || ""
                  }

                  const mappedItems = (order.items || []).map((i: any) => ({
                    name: i.menuItem?.name || "Item",
                    quantity: i.quantity,
                  }))

                  return (
                    <Card key={order.id} className="bg-white border border-[#E5E5E5] rounded-3xl shadow-sm overflow-hidden hover:shadow-md transition-all">
                      <CardContent className="p-5 space-y-4">
                        {/* Card Header */}
                        <div className="flex items-start justify-between border-b border-gray-100 pb-3">
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-bold text-gray-900 text-sm">{order.orderNumber}</span>
                              <span className={getTagColorClass(orderType)}>{orderType}</span>
                              {getStatusBadge(order.status)}
                            </div>
                            <p className="text-xs text-[#9E9E9E] mt-1">Pemesan: <span className="font-semibold text-gray-700">{customerName}</span></p>
                          </div>
                          <div className="text-right">
                            <span className="text-green-600 font-extrabold text-base block">Rp {deliveryFee.toLocaleString("id-ID")}</span>
                            <p className="text-[8px] font-bold text-[#9E9E9E] tracking-wider uppercase">TARIF BERSIH</p>
                          </div>
                        </div>

                        {/* Items Section */}
                        <div className="bg-gray-50 rounded-2xl p-3 border border-gray-150/50">
                          <p className="text-[9px] font-bold text-gray-400 uppercase tracking-wider">Detail Item:</p>
                          <ul className="text-xs text-gray-600 font-semibold space-y-0.5 mt-1">
                            {mappedItems.map((item: any, idx: number) => (
                              <li key={idx} className="flex items-center gap-1.5">
                                <span className="w-1.5 h-1.5 rounded-full bg-[#FF6B00] shrink-0" />
                                {item.name} x{item.quantity}
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Delivery Address */}
                        <div className="flex items-start gap-3">
                          <div className="w-5 h-5 rounded-full bg-green-50 flex items-center justify-center shrink-0 mt-0.5 border border-green-200">
                            <span className="w-2 h-2 rounded-full bg-green-500" />
                          </div>
                          <div className="flex-1">
                            <p className="text-[9px] font-bold text-[#9E9E9E] uppercase leading-none">Antar Ke (Customer)</p>
                            <p className="text-xs font-semibold text-gray-500 mt-0.5">
                              {deliveryZone ? `Zona ${deliveryZone}${deliveryPlace ? ` — ${deliveryPlace}` : ""}` : addressStr}
                            </p>
                          </div>
                        </div>

                        {/* Actions */}
                        <div className="flex items-center justify-between gap-4 pt-1">
                          <div className="text-xs text-[#9E9E9E] font-semibold">
                            Total Belanja: Rp {total.toLocaleString("id-ID")}
                          </div>
                          {order.status === "PENDING" ? (
                            <button
                              type="button"
                              onClick={() => handleAcceptOrder(order.id)}
                              className="bg-[#FF6B00] hover:bg-[#E56000] text-white text-xs font-bold py-2 px-4 rounded-xl shadow-md shadow-orange-500/10 transition-all active:scale-95 flex items-center gap-1"
                            >
                              <span>Terima Pesanan</span>
                            </button>
                          ) : (
                            <Link href={`/hustler/orders/${order.id}`}>
                              <button
                                type="button"
                                className="bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-bold py-2 px-4 rounded-xl transition-all active:scale-95 flex items-center gap-1"
                              >
                                <span>Lihat Detail</span>
                                <ChevronRight className="w-3.5 h-3.5" />
                              </button>
                            </Link>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  )
                })}

                {/* Empty State */}
                {orders.length === 0 && (
                  <div className="bg-white rounded-3xl p-12 text-center border border-[#E5E5E5] shadow-sm flex flex-col items-center justify-center space-y-3">
                    <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center text-gray-400">
                      <Package className="w-8 h-8 text-gray-400" />
                    </div>
                    <h3 className="font-bold text-gray-800 text-base">Tidak Ada Pesanan</h3>
                    <p className="text-xs text-gray-500 max-w-xs leading-relaxed">
                      {activeTab === "all" && "Anda tidak memiliki riwayat pesanan apa pun."}
                      {activeTab === "active" && "Anda tidak memiliki pesanan aktif yang sedang dijalankan."}
                      {activeTab === "completed" && "Anda belum memiliki riwayat penyelesaian pesanan."}
                    </p>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Nav */}
      <MainNavbar activeTab="orders" />
    </div>
  )
}