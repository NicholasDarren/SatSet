"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Star, DollarSign, Package, Power } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { MainNavbar } from "@/components/layout"
import { useAuthStore } from "@/store"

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

export default function HustlerHomePage() {
  const router = useRouter()
  const { user, isHustlerMode, isOnline, setIsOnline } = useAuthStore()

  // Hustler states
  const [showToast, setShowToast] = useState(false)
  const [toastMessage, setToastMessage] = useState("")

  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted && (!isHustlerMode || user?.role !== "hustler")) {
      router.push("/profile");
    }
  }, [mounted, isHustlerMode, user, router]);

  // DB-fetched state
  const [activeOrderId, setActiveOrderId] = useState<string | null>(null)
  const [pendingStoreOrders, setPendingStoreOrders] = useState<any[]>([])

  useEffect(() => {
    if (!user?.id) return

    // Check if hustler has an active order
    fetch(`/api/orders?hustlerId=${user.id}&status=ACTIVE`)
      .then(r => r.json())
      .then(json => {
        const activeOrders = json.data?.orders || []
        if (activeOrders.length > 0) {
          setActiveOrderId(activeOrders[0].id)
        } else {
          setActiveOrderId(null)
        }
      })
      .catch(() => setActiveOrderId(null))

    // Fetch pending orders (no hustler assigned)
    fetch(`/api/orders?status=PENDING`)
      .then(r => r.json())
      .then(json => setPendingStoreOrders(json.data?.orders ?? []))
      .catch(() => setPendingStoreOrders([]))
  }, [user?.id])

  const handleToggleOnline = () => {
    const newStatus = !isOnline
    setIsOnline(newStatus)
    if (newStatus) {
      setToastMessage("Logged in as Hustler")
      setShowToast(true)
      setTimeout(() => setShowToast(false), 3000)
    }
  }

  const handleAcceptStoreOrder = async (orderId: string) => {
    if (!user?.id) return
    try {
      await fetch(`/api/orders/${orderId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ hustlerId: user.id, status: "PREPARING" }),
      })
    } catch (err) {
      console.error("Failed to assign hustler to order:", err)
    }
    router.push(`/hustler/orders/${orderId}`)
  }

  // Redirect if not in Hustler Mode
  if (!mounted || !isHustlerMode || user?.role !== "hustler") {
    return null
  }

  return (
    <div className="min-h-screen bg-[#F5F5F5] pb-20 md:pb-28">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white border-b border-[#E0E0E0] shadow-sm">
        <div className="max-w-5xl mx-auto flex items-center justify-between px-6 py-3">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-[#FF6B00] rounded-lg flex items-center justify-center text-white font-bold text-xl">S</div>
            <div>
              <span className="text-xl font-bold text-[#FF6B00] block leading-none">SATSET</span>
              <span className="text-[10px] font-bold text-[#9E9E9E] tracking-wider uppercase">HUSTLER MODE</span>
            </div>
          </div>

          {/* Round toggle button */}
          <button
            onClick={handleToggleOnline}
            className={`w-11 h-11 rounded-full flex items-center justify-center transition-all duration-300 relative focus:outline-none ${
              isOnline 
                ? "bg-green-500 text-white shadow-lg shadow-green-500/30 scale-100 hover:scale-105 active:scale-95" 
                : "bg-gray-100 text-gray-400 hover:bg-gray-200"
            }`}
            aria-label="Toggle Hustler Status"
          >
            <Power className="w-5 h-5" strokeWidth={2.8} />
            {isOnline && (
              <span className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 bg-green-400 border-2 border-white rounded-full animate-ping" />
            )}
          </button>
        </div>
      </header>

      {/* Content column */}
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

        <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-20 py-6 space-y-6">
          
          {/* Stats section */}
          <section className="bg-white rounded-2xl border border-[#E5E5E5] p-5 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-gray-900">Performa Hari Ini</h3>
              <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold transition-all ${isOnline ? 'bg-green-50 text-green-600' : 'bg-gray-100 text-gray-500'}`}>
                <span className={`w-2 h-2 rounded-full ${isOnline ? 'bg-green-500 animate-pulse' : 'bg-gray-400'}`} />
                {isOnline ? "Online - Siap Terima Order" : "Offline - Istirahat"}
              </span>
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div className="bg-[#FFF3EB] rounded-xl p-3 text-center">
                <Package className="w-5 h-5 text-[#FF6B00] mx-auto mb-1.5" />
                <p className="text-xl font-bold text-gray-900">12</p>
                <p className="text-[10px] font-semibold text-[#9E9E9E]">Selesai</p>
              </div>
              <div className="bg-green-50 rounded-xl p-3 text-center">
                <DollarSign className="w-5 h-5 text-green-500 mx-auto mb-1.5" />
                <p className="text-xl font-bold text-gray-900">285k</p>
                <p className="text-[10px] font-semibold text-[#9E9E9E]">Pendapatan</p>
              </div>
              <div className="bg-blue-50 rounded-xl p-3 text-center">
                <Star className="w-5 h-5 text-blue-500 fill-blue-500 mx-auto mb-1.5" />
                <p className="text-xl font-bold text-gray-900">4.8</p>
                <p className="text-[10px] font-semibold text-[#9E9E9E]">Rating</p>
              </div>
            </div>
          </section>

          {/* List of created orders without drivers */}
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-gray-900">Pesanan Kampus Tersedia</h2>
              {isOnline && !activeOrderId && (
                <span className="text-xs font-bold text-orange-500 bg-orange-50 px-2 py-0.5 rounded-md">
                  {pendingStoreOrders.length} Order Menunggu
                </span>
              )}
            </div>

            {activeOrderId ? (
              <div className="bg-white rounded-2xl p-10 text-center border border-[#E5E5E5] shadow-sm flex flex-col items-center justify-center space-y-3">
                <div className="w-16 h-16 bg-orange-50 rounded-full flex items-center justify-center text-[#FF6B00] animate-pulse">
                  <Package className="w-8 h-8" />
                </div>
                <h3 className="font-bold text-gray-800 text-base">Tugas Sedang Berlangsung</h3>
                <p className="text-xs text-gray-500 max-w-xs leading-relaxed">
                  Anda sedang memiliki tugas pengantaran yang aktif. Silakan selesaikan tugas tersebut terlebih dahulu sebelum menerima pesanan lainnya.
                </p>
                <Link href={`/hustler/orders/${activeOrderId}`} className="w-full pt-2">
                  <Button variant="primary-orange" className="w-full py-2.5 rounded-xl font-bold text-sm">
                    Lihat Detail Tugas
                  </Button>
                </Link>
              </div>
            ) : isOnline ? (
              <div className="space-y-4">
                {/* Orders from the DB (placed by customers via the Cart) - Rendered First (Newest First) */}
                {pendingStoreOrders.map((order: any) => {
                  const orderType = order.merchant?.type || "CUSTOM"
                  const customerName = order.customer?.name || "Customer"
                  const deliveryFee = order.deliveryFee || 0
                  const total = order.total || 0
                  // Parse deliveryAddress "Zona A — Some Place" 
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
                    price: i.price,
                  }))

                  return (
                    <Card key={order.id} className="bg-white border border-[#E5E5E5] rounded-2xl shadow-sm overflow-hidden transition-all hover:shadow-md">
                      <div className="p-5 space-y-4">
                        {/* Order Header */}
                        <div className="flex items-start justify-between border-b border-gray-100 pb-3">
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-bold text-gray-900 text-base">{order.orderNumber}</span>
                              <span className={getTagColorClass(orderType)}>{orderType}</span>
                            </div>
                            <p className="text-xs text-[#9E9E9E] mt-0.5">Pemesan: <span className="font-semibold text-gray-700">{customerName}</span></p>
                          </div>
                          <div className="text-right">
                            <span className="text-green-600 font-extrabold text-lg">Rp {deliveryFee.toLocaleString("id-ID")}</span>
                            <p className="text-[9px] font-bold text-[#9E9E9E] tracking-wider uppercase">TARIF BERSIH</p>
                          </div>
                        </div>

                        {/* Order Items */}
                        <div className="bg-gray-50 rounded-xl p-3 border border-gray-150/50">
                          <p className="text-[9px] font-bold text-gray-400 uppercase tracking-wider">Item Pengiriman:</p>
                          <ul className="text-xs text-gray-600 font-semibold space-y-0.5 mt-1">
                            {mappedItems.map((item: any, idx: number) => (
                              <li key={idx} className="flex items-center gap-1.5">
                                <span className="w-1.5 h-1.5 rounded-full bg-[#FF6B00] shrink-0" />
                                {item.name} x{item.quantity}
                              </li>
                            ))}
                          </ul>
                          {orderType?.toUpperCase() === "CUSTOM" && (
                            <div className="mt-2 pt-2 border-t border-gray-200 flex items-center gap-4 text-xs font-bold text-gray-700">
                              <div>
                                <span className="text-[#9E9E9E] font-medium">Berat:</span>{" "}
                                {order.notes?.replace("Weight:", "").trim() || "0 Kg"}
                              </div>
                              <div className="w-px h-3 bg-gray-300" />
                              <div>
                                <span className="text-[#9E9E9E] font-medium">Est. Harga:</span>{" "}
                                Rp {(mappedItems[0]?.price || 0).toLocaleString("id-ID")}
                              </div>
                            </div>
                          )}
                        </div>

                        {/* Delivery Info */}
                        <div className="flex items-start gap-3">
                          <div className="w-5 h-5 rounded-full bg-green-50 flex items-center justify-center shrink-0 mt-0.5 border border-green-200">
                            <span className="w-2.5 h-2.5 rounded-full bg-green-500" />
                          </div>
                          <div className="flex-1">
                            <p className="text-[10px] font-bold text-[#9E9E9E] uppercase leading-none">Antar Ke (Customer)</p>
                            <p className="text-xs font-semibold text-gray-500 mt-0.5">
                              {deliveryZone ? `Zona ${deliveryZone}${deliveryPlace ? ` — ${deliveryPlace}` : ""}` : addressStr}
                            </p>
                          </div>
                        </div>

                        {/* Accept button */}
                        <div className="flex items-center justify-between gap-4 pt-1">
                          <div className="text-xs text-[#9E9E9E] font-semibold">
                            Total: Rp {total.toLocaleString("id-ID")}
                          </div>
                          <button
                            type="button"
                            onClick={() => handleAcceptStoreOrder(order.id)}
                            className="bg-[#FF6B00] hover:bg-[#E56000] text-white text-xs font-bold py-2.5 px-6 rounded-xl shadow-md shadow-orange-500/10 transition-transform active:scale-95 flex items-center gap-1.5"
                          >
                            <span>Terima Pesanan</span>
                          </button>
                        </div>
                      </div>
                    </Card>
                  )
                })}

                {pendingStoreOrders.length === 0 && (
                  <div className="bg-white rounded-2xl p-10 text-center border border-dashed border-gray-300">
                    <p className="text-gray-400 font-bold">Semua pesanan telah diambil!</p>
                    <p className="text-xs text-gray-400 mt-1">Pantau terus untuk pesanan baru berikutnya.</p>
                  </div>
                )}
              </div>
            ) : (
              <div className="bg-white rounded-2xl p-10 text-center border border-[#E5E5E5] shadow-sm flex flex-col items-center justify-center space-y-3">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center text-gray-400">
                  <Power className="w-8 h-8" />
                </div>
                <h3 className="font-bold text-gray-800 text-base">Status Anda: Offline</h3>
                <p className="text-xs text-gray-500 max-w-xs leading-relaxed">
                  Nyalakan saklar bulat di kanan atas untuk mengaktifkan status penerimaan pesanan dan mulai menerima pengantaran.
                </p>
              </div>
            )}
          </section>
        </div>
      </div>

      {/* Bottom Nav */}
      <MainNavbar activeTab="home" />

      {/* Toast alert */}
      {showToast && (
        <div className="fixed bottom-24 left-1/2 -translate-x-1/2 bg-gradient-to-r from-orange-500 to-orange-600 text-white py-3.5 px-6 rounded-2xl shadow-xl font-bold text-sm z-50 flex items-center gap-2.5 animate-in fade-in slide-in-from-bottom-4 duration-300">
          <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  )
}
