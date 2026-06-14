"use client"

import { useState, useEffect } from "react"
import { useParams } from "next/navigation"
import Link from "next/link"
import { MapPin, Navigation, Clock, Phone, Package, AlertTriangle, ArrowLeft, CheckCircle, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

// Mock database for campus orders
const availableOrders = [
  {
    id: "ORD-20260431-001",
    customerName: "Kai",
    customerPhone: "081234567803",
    type: "Food",
    pickupMerchant: "Warung Nusantara",
    pickupAddress: "Zona B - UC Walk, Lantai Dasar",
    deliveryAddress: "Zona A - UC Tower, Lt. 12",
    distance: 1.2,
    estimatedTime: 8,
    earnings: 12000,
    items: ["Nasi Goreng Spesial x1", "Es Jeruk Manis x1"],
    customerInstructions: "Tolong sambalnya dipisah ya!",
    orderTime: "14:30",
    status: "pending",
  },
  {
    id: "ORD-20260431-002",
    customerName: "Greg",
    customerPhone: "081234567802",
    type: "Beverages",
    pickupMerchant: "Kopi Kita",
    pickupAddress: "Zona B - Denver Food",
    deliveryAddress: "Zona C - Kozko Blok B6",
    distance: 2.1,
    estimatedTime: 12,
    earnings: 15000,
    items: ["Kopi Aren Dingin x2", "Croissant Keju x1"],
    customerInstructions: "Kopinya agak manis ya kak.",
    orderTime: "19:45",
    status: "pending",
  },
]

type OrderStatus = "pending" | "picked_up" | "delivered"

const zoneDescriptions: Record<string, string> = {
  A: "UC Tower / Main Building",
  B: "UC Walk / Denver Food",
  C: "Kozko / Hokky",
}

const getPickupAddress = (merchantName: string | null, orderType: string) => {
  if (!merchantName) return "Zona A - Main Building"
  if (merchantName === "Warung Nusantara") return "Zona B - UC Walk, Lantai Dasar"
  if (merchantName === "Kopi Kita") return "Zona B - Denver Food"
  if (merchantName === "Print Quick") return "Zona A - UC Tower, Lt. 1"
  if (orderType === "FOOD") return "Zona B - UC Walk / Denver Food"
  if (orderType === "PRINT") return "Zona A - UC Tower / Main Building"
  return "Zona A - UC Tower / Main Building"
}

export default function DriverOrderDetailPage() {
  const params = useParams()
  const orderId = params.id as string

  const [dbOrder, setDbOrder] = useState<any>(null)
  const [dbLoading, setDbLoading] = useState(true)

  useEffect(() => {
    fetch(`/api/orders/${orderId}`)
      .then(r => r.json())
      .then(json => {
        if (json.success) setDbOrder(json.data)
      })
      .catch(console.error)
      .finally(() => setDbLoading(false))
  }, [orderId])

  // Map DB status to local OrderStatus
  const mapStoreStatusToDriverStatus = (storeStatus: string): OrderStatus => {
    switch (storeStatus) {
      case "PENDING":
      case "CONFIRMED":
      case "PREPARING":
        return "pending"
      case "PICKED_UP":
      case "IN_TRANSIT":
        return "picked_up"
      case "DELIVERED":
        return "delivered"
      default:
        return "pending"
    }
  }

  const mockOrder = availableOrders.find((o) => o.id === orderId)

  // Build the order display object from dbOrder or fallback to mock
  const order = dbOrder
    ? {
        id: dbOrder.orderNumber,
        customerName: dbOrder.customer?.name || "Customer",
        customerPhone: "+6281234567890",
        type: dbOrder.merchant?.type || "FOOD",
        pickupMerchant: dbOrder.merchant?.name || "Custom Order",
        pickupAddress: getPickupAddress(dbOrder.merchant?.name || null, dbOrder.merchant?.type || "FOOD"),
        deliveryAddress: dbOrder.deliveryAddress || "Zona A",
        distance: 1.2,
        estimatedTime: 10,
        earnings: dbOrder.deliveryFee || 0,
        items: (dbOrder.items || []).map((it: any) => `${it.menuItem?.name || "Item"} x${it.quantity}`),
        customerInstructions: dbOrder.notes || "",
        orderTime: new Date(dbOrder.createdAt).toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" }),
        status: mapStoreStatusToDriverStatus(dbOrder.status),
      }
    : mockOrder || {
        id: orderId || "ORD-001",
        customerName: "Budi Santoso",
        customerPhone: "081234567890",
        type: "Food",
        pickupMerchant: "Warung Nusantara",
        pickupAddress: "Zona B - UC Walk, Lantai Dasar",
        deliveryAddress: "Zona A - UC Tower, Lt. 12",
        distance: 2.5,
        estimatedTime: 15,
        earnings: 15000,
        items: ["Nasi Goreng x1", "Es Teh x2", "Ayam Goreng x1"],
        customerInstructions: "Jangan lupa bawa tissue ya!",
        orderTime: "10:30",
        status: "pending",
      }

  const [localStatus, setLocalStatus] = useState<OrderStatus>("pending")

  const status: OrderStatus = dbOrder
    ? mapStoreStatusToDriverStatus(dbOrder.status)
    : (mockOrder ? localStatus : "pending")

  // Initialize local status for mock orders
  useEffect(() => {
    if (mockOrder && !dbOrder) {
      setLocalStatus(mockOrder.status as OrderStatus)
    }
  }, [mockOrder, dbOrder])

  const handleCompletePickup = async () => {
    if (dbOrder) {
      try {
        const res = await fetch(`/api/orders/${orderId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ status: "IN_TRANSIT" })
        })
        const json = await res.json()
        if (json.success) setDbOrder(json.data)
      } catch (err) {
        console.error("Failed to update order status to IN_TRANSIT:", err)
      }
    } else {
      setLocalStatus("picked_up")
    }
  }

  const handleCompleteDelivery = async () => {
    if (dbOrder) {
      try {
        const res = await fetch(`/api/orders/${orderId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ status: "DELIVERED" })
        })
        const json = await res.json()
        if (json.success) setDbOrder(json.data)
      } catch (err) {
        console.error("Failed to update order status to DELIVERED:", err)
      }
    } else {
      setLocalStatus("delivered")
    }
  }

  const handleCallCustomer = () => {
    window.location.href = `tel:${order.customerPhone}`
  }

  const handleNavigateToPickup = () => {
    console.log("Navigating to pickup maps...")
  }

  const handleNavigateToDelivery = () => {
    console.log("Navigating to delivery maps...")
  }

  const handleReportIssue = () => {
    console.log("Report issue clicked")
  }

  if (dbLoading) {
    return (
      <div className="min-h-screen bg-[#F5F5F5] flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-[#FF6B00] border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#F5F5F5] text-[#1A1A1A] pb-36">
      {/* ============ HEADER ============ */}
      <header className="sticky top-0 z-50 bg-white border-b border-[#E0E0E0] shadow-sm">
        <div className="max-w-5xl mx-auto flex items-center gap-4 px-6 py-3">
          <Link href="/hustler/home">
            <Button variant="ghost" size="icon" className="text-[#FF6B00] hover:bg-gray-100 rounded-full">
              <ArrowLeft className="w-6 h-6" />
            </Button>
          </Link>
          <div className="flex-1">
            <h1 className="text-lg font-bold text-[#1A1A1A]">Detail Tugas</h1>
            <p className="text-xs text-[#6B7280] font-bold">{order.id}</p>
          </div>
          <Badge
            variant={
              status === "delivered"
                ? "success"
                : status === "picked_up"
                ? "warning"
                : "default"
            }
            className="text-xs font-bold"
          >
            {status === "pending" && "Menunggu Penjemputan"}
            {status === "picked_up" && "Sedang Diantar"}
            {status === "delivered" && "Selesai"}
          </Badge>
        </div>
      </header>

      {/* ============ MAIN CONTENT AREA — with side decorations ============ */}
      <div className="relative">
        {/* ===== LEFT decorative assets ===== */}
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

        {/* ===== RIGHT decorative assets ===== */}
        <div className="hidden lg:block fixed right-0 top-0 bottom-0 w-[calc((100vw-64rem)/2)] pointer-events-none select-none z-10" aria-hidden="true">
          <div className="absolute -right-10 top-[18%] w-36 h-36 rounded-full border-[3px] border-[#FF6B00]/12" />
          <div className="absolute right-16 top-[28%] w-8 h-8 rounded-full bg-[#FF6B00]/10" />
          <svg className="absolute right-8 top-[45%] opacity-10" width="36" height="36" viewBox="0 0 36 36">
            <polygon points="18,2 34,34 2,34" fill="none" stroke="#FF6B00" strokeWidth="2.5" />
          </svg>
          <div className="absolute -right-6 top-[70%] w-20 h-20 rounded-full bg-[#FF6B00]/5" />
        </div>

        <div className="max-w-2xl mx-auto px-4 py-6 relative z-20 space-y-4">
          
          {/* ============ LIVE MAP CONTAINER ============ */}
          <section className="overflow-hidden rounded-2xl border border-[#E5E5E5] shadow-sm">
            <div className="bg-gradient-to-br from-gray-100 to-gray-200 h-56 flex items-center justify-center relative overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-full h-full relative">
                  {/* Route Line */}
                  <svg className="absolute inset-0 w-full h-full" style={{ zIndex: 1 }}>
                    <line
                      x1="20%"
                      y1="80%"
                      x2="50%"
                      y2="50%"
                      stroke="#FF6B00"
                      strokeWidth="3"
                      strokeDasharray="8,4"
                      className="opacity-70"
                    />
                    <line
                      x1="50%"
                      y1="50%"
                      x2="80%"
                      y2="20%"
                      stroke="#00D9A5"
                      strokeWidth="3"
                      strokeDasharray="8,4"
                      className="opacity-70"
                    />
                  </svg>
                  {/* Pickup Marker */}
                  <div className="absolute left-[20%] top-[80%] transform -translate-x-1/2 -translate-y-1/2 z-10">
                    <div className="w-8 h-8 bg-[#FF6B00] rounded-full flex items-center justify-center shadow-lg shadow-orange-500/20">
                      <MapPin className="w-4 h-4 text-white" />
                    </div>
                    <p className="text-[10px] font-bold text-center mt-1 text-[#6B7280]">Pickup</p>
                  </div>
                  {/* Delivery Marker */}
                  <div className="absolute left-[80%] top-[20%] transform -translate-x-1/2 -translate-y-1/2 z-10">
                    <div className="w-8 h-8 bg-[#00D9A5] rounded-full flex items-center justify-center shadow-lg shadow-green-500/20">
                      <MapPin className="w-4 h-4 text-white" />
                    </div>
                    <p className="text-[10px] font-bold text-center mt-1 text-[#6B7280]">Delivery</p>
                  </div>
                  {/* Hustler Location */}
                  <div className="absolute left-[50%] top-[50%] transform -translate-x-1/2 -translate-y-1/2 z-10">
                    <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-xl animate-bounce">
                      <Navigation className="w-5 h-5 text-[#FF6B00]" />
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Distance and Estimated Time badge */}
              <div className="absolute bottom-4 left-4 bg-white border border-[#E5E5E5] rounded-xl px-3 py-2 shadow-lg z-20">
                <div className="flex items-center gap-2 text-xs font-bold text-[#1A1A1A]">
                  <Navigation className="w-4 h-4 text-[#FF6B00]" />
                  <span>{order.distance} km</span>
                  <span className="text-[#E5E5E5]">|</span>
                  <Clock className="w-4 h-4 text-[#00D9A5]" />
                  <span>{order.estimatedTime} menit</span>
                </div>
              </div>
            </div>
          </section>

          {/* ============ CENTERED STATUS STEPPER TIMELINE ============ */}
          <section>
            <Card className="bg-white border-[#E5E5E5] shadow-sm overflow-hidden">
              <CardContent className="p-4 relative">
                
                {/* Connecting background bar Segment 1 (Diterima -> Dijemput) */}
                <div className="absolute top-[36px] left-[16.6%] right-[50%] h-1 bg-gray-200 -translate-y-1/2 rounded-full overflow-hidden">
                  <div 
                    className={`h-full transition-all duration-500 rounded-full ${
                      (status === "picked_up" || status === "delivered") 
                        ? "bg-[#00D9A5]" 
                        : status === "pending" 
                        ? "bg-[#FF6B00]" 
                        : "bg-transparent"
                    }`}
                  />
                </div>

                {/* Connecting background bar Segment 2 (Dijemput -> Diantar) */}
                <div className="absolute top-[36px] left-[50%] right-[16.6%] h-1 bg-gray-200 -translate-y-1/2 rounded-full overflow-hidden">
                  <div 
                    className={`h-full transition-all duration-500 rounded-full ${
                      status === "delivered" 
                        ? "bg-[#00D9A5]" 
                        : status === "picked_up" 
                        ? "bg-[#FF6B00]" 
                        : "bg-transparent"
                    }`}
                  />
                </div>

                {/* Steps layout */}
                <div className="relative flex justify-between w-full">
                  
                  {/* Step 1: Diterima */}
                  <div className="flex flex-col items-center flex-1 min-w-0">
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 text-sm font-bold relative z-10 bg-[#00D9A5] text-white shadow-md shadow-green-500/10"
                    >
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="mt-2.5 text-[10px] font-bold text-center leading-tight text-[#00D9A5]">
                      Diterima
                    </span>
                  </div>

                  {/* Step 2: Dijemput */}
                  <div className="flex flex-col items-center flex-1 min-w-0">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 text-sm font-bold relative z-10 transition-all duration-300 ${
                        status === "pending"
                          ? "bg-[#FF6B00] text-white shadow-lg shadow-orange-500/20 ring-4 ring-[#FF6B00]/20 animate-pulse"
                          : (status === "picked_up" || status === "delivered")
                          ? "bg-[#00D9A5] text-white shadow-md shadow-green-500/10"
                          : "bg-gray-100 text-gray-400"
                      }`}
                    >
                      {(status === "picked_up" || status === "delivered") ? (
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      ) : (
                        <Package className="w-5 h-5" />
                      )}
                    </div>
                    <span className={`mt-2.5 text-[10px] font-bold text-center leading-tight transition-colors duration-200 ${
                      status === "pending"
                        ? "text-gray-900"
                        : (status === "picked_up" || status === "delivered")
                        ? "text-[#00D9A5]"
                        : "text-[#6B7280]"
                    }`}>
                      Dijemput
                    </span>
                  </div>

                  {/* Step 3: Diantar */}
                  <div className="flex flex-col items-center flex-1 min-w-0">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 text-sm font-bold relative z-10 transition-all duration-300 ${
                        status === "picked_up"
                          ? "bg-[#FF6B00] text-white shadow-lg shadow-orange-500/20 ring-4 ring-[#FF6B00]/20 animate-pulse"
                          : status === "delivered"
                          ? "bg-[#00D9A5] text-white shadow-md shadow-green-500/10"
                          : "bg-gray-100 text-gray-400"
                      }`}
                    >
                      {status === "delivered" ? (
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      ) : (
                        <MapPin className="w-5 h-5" />
                      )}
                    </div>
                    <span className={`mt-2.5 text-[10px] font-bold text-center leading-tight transition-colors duration-200 ${
                      status === "picked_up"
                        ? "text-gray-900"
                        : status === "delivered"
                        ? "text-[#00D9A5]"
                        : "text-[#6B7280]"
                    }`}>
                      Diantar
                    </span>
                  </div>

                </div>
              </CardContent>
            </Card>
          </section>

          {/* ============ ORDER & CUSTOMER INFORMATION ============ */}
          <section>
            <Card className="bg-white border-[#E5E5E5] shadow-sm">
              <CardHeader className="pb-3 border-b border-[#E5E5E5]">
                <CardTitle className="text-[#1A1A1A] text-base font-bold">Informasi Tugas</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 pt-4">
                
                {/* Customer Info Row */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#FF6B00] flex items-center justify-center text-white font-extrabold shadow-md shadow-orange-500/10">
                      {order.customerName.charAt(0)}
                    </div>
                    <div>
                      <p className="font-bold text-[#1A1A1A] leading-tight">{order.customerName}</p>
                      <button
                        onClick={handleCallCustomer}
                        className="text-xs text-[#FF6B00] font-bold flex items-center gap-1.5 mt-0.5"
                      >
                        <Phone className="w-3.5 h-3.5" />
                        {order.customerPhone}
                      </button>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <Link href={`/chat/${orderId}`}>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="text-[#6B7280] hover:bg-gray-100 rounded-full"
                      >
                        <MessageCircle className="w-5 h-5 text-[#FF6B00]" />
                      </Button>
                    </Link>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={handleCallCustomer}
                      className="text-[#6B7280] hover:bg-gray-100 rounded-full"
                    >
                      <Phone className="w-5 h-5" />
                    </Button>
                  </div>
                </div>

                {/* Items Block */}
                <div className="border-t border-[#E5E5E5] pt-4">
                  <p className="text-[10px] font-bold text-[#6B7280] uppercase tracking-wider mb-2">Item Belanjaan</p>
                  <div className="bg-gray-50 rounded-xl p-3 border border-gray-100 space-y-1.5">
                    {(order.items as string[]).map((item: string, index: number) => (
                      <div key={index} className="flex items-center gap-2 text-sm text-gray-700 font-semibold">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#FF6B00]" />
                        <p>{item}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Addresses */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 border-t border-[#E5E5E5] pt-4">
                  <div>
                    <p className="text-[10px] font-bold text-[#6B7280] uppercase tracking-wider mb-1">Titik Ambil (Merchant)</p>
                    <p className="text-[#1A1A1A] font-bold text-sm">{order.pickupMerchant}</p>
                    <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">{order.pickupAddress}</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-[#6B7280] uppercase tracking-wider mb-1">Titik Antar (Customer)</p>
                    <p className="text-[#1A1A1A] font-bold text-sm">{order.customerName}</p>
                    <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">{order.deliveryAddress}</p>
                  </div>
                </div>

                {/* Instructions */}
                {order.customerInstructions && (
                  <div className="border-t border-[#E5E5E5] pt-4">
                    <p className="text-[10px] font-bold text-[#6B7280] uppercase tracking-wider mb-1.5">Catatan Khusus</p>
                    <div className="bg-gray-50 rounded-xl p-3 border border-gray-100">
                      <p className="text-xs text-gray-600 font-medium leading-relaxed italic">&quot;{order.customerInstructions}&quot;</p>
                    </div>
                  </div>
                )}

                {/* Earnings Summary */}
                <div className="border-t border-[#E5E5E5] pt-4 flex items-center justify-between">
                  <div>
                    <p className="text-[10px] font-bold text-[#6B7280] uppercase tracking-wider">Tarif Penghasilan</p>
                    <p className="text-xs text-gray-400 font-bold mt-0.5">Biaya penjemputan & ongkir bersih</p>
                  </div>
                  <p className="text-2xl font-black text-[#00D9A5]">
                    Rp {order.earnings.toLocaleString("id-ID")}
                  </p>
                </div>

              </CardContent>
            </Card>
          </section>

          {/* Report Button */}
          <Button
            variant="ghost"
            className="w-full text-[#FF3B3B] hover:bg-[#FF3B3B]/5 py-3 rounded-xl border border-dashed border-[#FF3B3B]/20 font-bold"
            onClick={handleReportIssue}
          >
            <AlertTriangle className="w-4 h-4 mr-2" />
            Laporkan Kendala Tugas
          </Button>

        </div>
      </div>

      {/* ============ DOUBLE-RESPONSIVE FIXED BOTTOM ACTION BAR ============ */}
      
      {/* 1. MOBILE ONLY PANEL: Flush and attached at screen bottom */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-[#E5E5E5] z-40 shadow-[0_-8px_24px_rgba(0,0,0,0.06)]">
        <div className="max-w-2xl mx-auto px-4 py-4 space-y-3">
          {/* Navigation link triggers */}
          <div className="flex gap-3">
            {status === "pending" && (
              <Button
                variant="outline"
                className="w-full border-[#FF6B00] text-[#FF6B00] hover:bg-[#FF6B00]/10 h-12 rounded-xl font-bold"
                onClick={handleNavigateToPickup}
              >
                <Navigation className="w-4 h-4 mr-2 animate-pulse" />
                Navigasi ke Titik Ambil
              </Button>
            )}
            {status === "picked_up" && (
              <Button
                variant="outline"
                className="w-full border-[#00D9A5] text-[#00D9A5] hover:bg-[#00D9A5]/10 h-12 rounded-xl font-bold"
                onClick={handleNavigateToDelivery}
              >
                <Navigation className="w-4 h-4 mr-2 animate-pulse" />
                Navigasi ke Titik Antar
              </Button>
            )}
          </div>

          {/* Workflow Status Shifters */}
          {status === "pending" && (
            <Button
              variant="primary-orange"
              className="w-full h-14 text-base font-bold rounded-2xl shadow-lg shadow-orange-500/10 active:scale-95 transition-transform"
              onClick={handleCompletePickup}
            >
              <CheckCircle className="w-5 h-5 mr-2" />
              Selesai Penjemputan (Paket Diambil)
            </Button>
          )}

          {status === "picked_up" && (
            <Button
              variant="primary-orange"
              className="w-full h-14 text-base font-bold rounded-2xl bg-[#00D9A5] hover:bg-[#00B98D] shadow-lg shadow-green-500/10 active:scale-95 transition-transform border-0"
              onClick={handleCompleteDelivery}
            >
              <CheckCircle className="w-5 h-5 mr-2" />
              Selesai Pengiriman (Pesanan Sampai)
            </Button>
          )}

          {status === "delivered" && (
            <div className="bg-[#00D9A5]/10 border border-[#00D9A5]/20 rounded-2xl p-4 text-center">
              <CheckCircle className="w-10 h-10 mx-auto mb-2 text-[#00D9A5]" />
              <p className="font-extrabold text-[#00D9A5] text-base">Tugas Berhasil Diselesaikan!</p>
              <p className="text-xs text-gray-500 mt-0.5">Saldo Rp {order.earnings.toLocaleString("id-ID")} telah dikreditkan ke dompet Anda.</p>
            </div>
          )}
        </div>
      </div>

      {/* 2. DESKTOP ONLY PANEL: macOS Dock-style floating navbar */}
      <div className="hidden md:block fixed bottom-5 left-1/2 -translate-x-1/2 w-full max-w-5xl px-6 z-40">
        <div className="bg-white/90 backdrop-blur-xl border border-[#E5E5E5] rounded-[24px] shadow-[0_12px_40px_-8px_rgba(0,0,0,0.12),0_0_0_1px_rgba(0,0,0,0.02)] px-6 py-4 w-full">
          <div className="flex items-center justify-between gap-6">
            
            {/* Left Side: Dynamic Navigation Trigger */}
            <div className="flex-1">
              {status === "pending" && (
                <Button
                  variant="outline"
                  className="w-full border-[#FF6B00] text-[#FF6B00] hover:bg-[#FF6B00]/10 h-12 rounded-xl font-bold transition-all"
                  onClick={handleNavigateToPickup}
                >
                  <Navigation className="w-4 h-4 mr-2 animate-pulse" />
                  Navigasi ke Titik Ambil
                </Button>
              )}
              {status === "picked_up" && (
                <Button
                  variant="outline"
                  className="w-full border-[#00D9A5] text-[#00D9A5] hover:bg-[#00D9A5]/10 h-12 rounded-xl font-bold transition-all"
                  onClick={handleNavigateToDelivery}
                >
                  <Navigation className="w-4 h-4 mr-2 animate-pulse" />
                  Navigasi ke Titik Antar
                </Button>
              )}
              {status === "delivered" && (
                <div className="flex items-center gap-2.5 text-[#00D9A5] font-extrabold text-sm">
                  <CheckCircle className="w-5 h-5 shrink-0" />
                  <span>Tugas Berhasil Diselesaikan!</span>
                </div>
              )}
            </div>

            {/* Right Side: Dynamic Main Shifters */}
            <div className="flex-1">
              {status === "pending" && (
                <Button
                  variant="primary-orange"
                  className="w-full h-12 text-sm font-bold rounded-xl shadow-md shadow-orange-500/10 active:scale-95 transition-transform"
                  onClick={handleCompletePickup}
                >
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Selesai Penjemputan (Paket Diambil)
                </Button>
              )}

              {status === "picked_up" && (
                <Button
                  variant="primary-orange"
                  className="w-full h-12 text-sm font-bold rounded-xl bg-[#00D9A5] hover:bg-[#00B98D] shadow-md shadow-green-500/10 active:scale-95 transition-transform border-0"
                  onClick={handleCompleteDelivery}
                >
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Selesai Pengiriman (Pesanan Sampai)
                </Button>
              )}

              {status === "delivered" && (
                <div className="text-right">
                  <span className="text-xs text-[#6B7280] font-bold block uppercase tracking-wider">SALDO DIKREDITKAN</span>
                  <span className="text-lg font-black text-[#00D9A5]">+Rp {order.earnings.toLocaleString("id-ID")}</span>
                </div>
              )}
            </div>

          </div>
        </div>
      </div>

    </div>
  )
}
