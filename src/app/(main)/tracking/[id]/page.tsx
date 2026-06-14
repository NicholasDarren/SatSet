"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { useParams } from "next/navigation"
import { Phone, MessageCircle, ChevronDown, ChevronUp, HelpCircle, MapPin, Star, Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useAuthStore } from "@/store"
import type { PlacedOrder } from "@/store"

const zoneDescriptions: Record<string, string> = {
  A: "UC Tower / Main Building",
  B: "UC Walk / Denver Food",
  C: "Kozko / Hokky",
}

const trackingSteps = [
  { id: "PENDING", label: "Order Placed", icon: "📋" },
  { id: "CONFIRMED", label: "Confirmed", icon: "✅" },
  { id: "PREPARING", label: "Preparing", icon: "👨‍🍳" },
  { id: "PICKED_UP", label: "Picked Up", icon: "📦" },
  { id: "IN_TRANSIT", label: "In Transit", icon: "🏍️" },
  { id: "DELIVERED", label: "Delivered", icon: "🏠" },
]

function getStepIndex(status: string): number {
  const idx = trackingSteps.findIndex((s) => s.id === status)
  return idx >= 0 ? idx : 0
}

const mapDbOrderToPlacedOrder = (o: any): PlacedOrder => {
  const addressStr = o.deliveryAddress || "";
  let deliveryZone = "A";
  let deliveryPlace = "";
  if (addressStr.startsWith("Zona ")) {
    const parts = addressStr.substring(5).split(" — ");
    deliveryZone = parts[0] || "A";
    deliveryPlace = parts[1] || "";
  }
  return {
    id: o.id,
    orderNumber: o.orderNumber,
    customerId: o.customerId,
    merchantId: o.merchantId,
    merchantName: o.merchant?.name || "Merchant",
    hustlerId: o.hustlerId,
    hustlerName: o.hustler?.user?.name || null,
    hustlerPhone: o.hustler?.user?.phone || null,
    customerName: o.customer?.name || "Customer",
    status: o.status,
    orderType: o.merchant?.type || "FOOD",
    items: o.items ? o.items.map((item: any) => ({
      name: item.menuItem?.name || "Item",
      quantity: item.quantity,
      price: item.price
    })) : [],
    subtotal: o.subtotal,
    deliveryFee: o.deliveryFee,
    zoneFee: 0,
    discount: Math.max(0, o.subtotal + o.deliveryFee - o.total),
    total: o.total,
    deliveryZone,
    deliveryPlace,
    paymentMethod: o.paymentMethod || "CASH",
    notes: o.notes || "",
    createdAt: o.createdAt,
  }
}

export default function TrackingPage() {
  const params = useParams()
  const orderId = params.id as string
  const { token, user } = useAuthStore()
  const [detailsExpanded, setDetailsExpanded] = useState(false)
  const [order, setOrder] = useState<PlacedOrder | undefined>(undefined)
  const [loading, setLoading] = useState(true)

  // Always fetch from database
  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const headers: HeadersInit = {
          'Content-Type': 'application/json',
        }
        if (token) {
          headers['Authorization'] = `Bearer ${token}`
        }
        if (user?.id) {
          headers['x-user-id'] = user.id
          headers['x-user-role'] = user.role
        }

        const res = await fetch(`/api/orders/${orderId}`, { headers })
        const json = await res.json()
        if (json.success && json.data) {
          const mapped = mapDbOrderToPlacedOrder(json.data)
          setOrder(mapped)
        }
      } catch (err) {
        console.error("Failed to fetch order from DB:", err)
      } finally {
        setLoading(false)
      }
    }
    fetchOrder()
  }, [orderId, token, user])

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(amount)
  }

  // Order not found in store
  if (!order) {
    if (loading) {
      return (
        <div className="min-h-screen bg-[#F5F5F5] flex flex-col items-center justify-center p-6 text-center">
          <div className="w-10 h-10 border-4 border-[#FF6B00] border-t-transparent rounded-full animate-spin mb-4" />
          <h2 className="text-xl font-bold text-gray-800">Loading Order Tracking...</h2>
        </div>
      )
    }
    return (
      <div className="min-h-screen bg-[#F5F5F5] flex flex-col items-center justify-center p-6 text-center">
        <div className="text-6xl mb-4">📦</div>
        <h2 className="text-xl font-bold text-gray-800">Order Not Found</h2>
        <p className="text-sm text-gray-500 max-w-sm mt-2">
          The order you&apos;re looking for doesn&apos;t exist or has expired.
        </p>
        <Link
          href="/home"
          className="mt-6 bg-[#FF6B00] text-white font-bold text-sm px-6 py-3 rounded-2xl shadow-lg shadow-orange-500/10 active:scale-95 transition-transform"
        >
          Back to Home
        </Link>
      </div>
    )
  }

  const currentStep = getStepIndex(order.status)
  const currentStepLabel = trackingSteps[currentStep]?.label || "Processing"
  const isSearching = order.hustlerId === null
  const isInTransit = order.status === "IN_TRANSIT"
  const createdDate = new Date(order.createdAt)
  const createdTimeStr = `${createdDate.getHours().toString().padStart(2, "0")}:${createdDate.getMinutes().toString().padStart(2, "0")}`

  return (
    <div className="min-h-screen bg-[#F5F5F5] pb-8">
      {/* ============ HEADER ============ */}
      <header className="sticky top-0 z-50 bg-white border-b border-[#E0E0E0] shadow-sm">
        <div className="max-w-5xl mx-auto flex items-center gap-4 px-6 py-3">
          <Link href="/orders" className="text-[#FF6B00]">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </Link>
          <div className="flex-1">
            <h1 className="text-lg font-semibold text-[#1A1A1A]">Track Order</h1>
            <p className="text-xs text-[#6B7280]">{order.orderNumber}</p>
          </div>
          {!isSearching && (
            <div className="bg-[#FF6B00]/10 text-[#FF6B00] text-xs font-bold px-3 py-1.5 rounded-full animate-pulse">
              10-15 min
            </div>
          )}
        </div>
      </header>

      {/* ============ MAIN CONTENT ============ */}
      <div className="relative">
        {/* Side decorations */}
        <div className="hidden lg:block fixed left-0 top-0 bottom-0 w-[calc((100vw-64rem)/2)] pointer-events-none select-none z-10" aria-hidden="true">
          <div className="absolute -left-16 top-[30%] w-44 h-44 rounded-full border-[3px] border-[#FF6B00]/15" />
          <div className="absolute left-12 top-[25%] w-5 h-5 rounded-full bg-[#FF6B00]/15" />
          <div className="absolute -left-8 top-[65%] w-24 h-24 rounded-full bg-[#FF6B00]/5" />
        </div>
        <div className="hidden lg:block fixed right-0 top-0 bottom-0 w-[calc((100vw-64rem)/2)] pointer-events-none select-none z-10" aria-hidden="true">
          <div className="absolute -right-10 top-[18%] w-36 h-36 rounded-full border-[3px] border-[#FF6B00]/12" />
          <div className="absolute right-16 top-[28%] w-8 h-8 rounded-full bg-[#FF6B00]/10" />
          <div className="absolute -right-6 top-[70%] w-20 h-20 rounded-full bg-[#FF6B00]/5" />
        </div>

        {/* ============ CONTENT COLUMN ============ */}
        <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-20 py-6 space-y-6">

          {/* ===== CURRENT STATUS BANNER ===== */}
          <div className={`rounded-2xl p-5 text-white shadow-lg ${
            isSearching
              ? "bg-gradient-to-r from-[#6366F1] to-[#8B5CF6]"
              : "bg-gradient-to-r from-[#FF6B00] to-[#FF914D]"
          }`}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium opacity-80">Current Status</p>
                <h2 className="text-xl font-bold mt-1">
                  {isSearching ? "Searching for Hustler..." : currentStepLabel}
                </h2>
                <p className="text-sm opacity-80 mt-1">
                  {isSearching
                    ? "Please wait while we find a hustler near you"
                    : "Estimated arrival: 10-15 min"}
                </p>
              </div>
              <div className="text-4xl">
                {isSearching ? (
                  <div className="relative">
                    <Search className="w-10 h-10 text-white animate-pulse" />
                  </div>
                ) : (
                  trackingSteps[currentStep]?.icon
                )}
              </div>
            </div>
          </div>

          {/* ===== SEARCHING HUSTLER ANIMATION ===== */}
          {isSearching && (
            <div className="bg-white rounded-2xl border border-[#E5E5E5] shadow-sm p-8 flex flex-col items-center text-center">
              {/* Pulsing search animation */}
              <div className="relative mb-6">
                <div className="w-24 h-24 bg-[#6366F1]/10 rounded-full animate-ping absolute inset-0" />
                <div className="w-24 h-24 bg-[#6366F1]/20 rounded-full animate-pulse absolute inset-0" style={{ animationDelay: '0.5s' }} />
                <div className="w-24 h-24 bg-gradient-to-br from-[#6366F1] to-[#8B5CF6] rounded-full flex items-center justify-center relative">
                  <Search className="w-10 h-10 text-white" />
                </div>
              </div>
              <h3 className="text-lg font-bold text-[#1A1A1A] mb-2">Looking for a Hustler...</h3>
              <p className="text-sm text-[#6B7280] max-w-xs leading-relaxed">
                Your order has been placed! We&apos;re searching for a hustler near the merchant to pick up your order.
              </p>
              <div className="flex items-center gap-2 mt-4 text-xs text-[#9E9E9E] font-medium">
                <div className="w-2 h-2 rounded-full bg-[#6366F1] animate-pulse" />
                <span>Order placed at {createdTimeStr}</span>
              </div>
            </div>
          )}

          {/* ===== TRACKING TIMELINE ===== */}
          {!isSearching && (
            <div className="bg-white rounded-2xl border border-[#E5E5E5] shadow-sm p-5 sm:p-6 overflow-hidden">
              <h3 className="text-sm font-bold text-[#1A1A1A] mb-6">Order Progress</h3>

              <div className="relative py-4 px-2">
                {/* Background connecting line */}
                <div className="absolute top-[36px] left-[8%] right-[8%] h-1 bg-gray-100 -translate-y-1/2 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#10B981] transition-all duration-500"
                    style={{ width: `${(currentStep / (trackingSteps.length - 1)) * 100}%` }}
                  />
                </div>

                {/* Steps row */}
                <div className="relative flex justify-between w-full">
                  {trackingSteps.map((step, index) => {
                    const isCompleted = index < currentStep || (currentStep === trackingSteps.length - 1 && index === currentStep)
                    const isCurrent = index === currentStep && currentStep !== trackingSteps.length - 1
                    return (
                      <div key={step.id} className="flex flex-col items-center flex-1 min-w-0">
                        <div
                          className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 text-sm font-bold relative z-10 transition-all duration-300 ${
                            isCompleted
                              ? "bg-[#10B981] text-white shadow-md shadow-green-500/10"
                              : isCurrent
                                ? "bg-[#FF6B00] text-white shadow-lg shadow-orange-500/20 ring-4 ring-[#FF6B00]/20 animate-pulse"
                                : "bg-gray-100 text-gray-400"
                          }`}
                        >
                          {isCompleted ? (
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                            </svg>
                          ) : (
                            <span className="text-base leading-none">{step.icon}</span>
                          )}
                        </div>
                        <span
                          className={`mt-2.5 text-[8px] sm:text-xs font-bold text-center leading-tight max-w-[65px] sm:max-w-[85px] break-words whitespace-normal transition-colors duration-200 ${
                            isCompleted || isCurrent ? "text-gray-900" : "text-gray-400"
                          }`}
                        >
                          {step.label}
                        </span>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>
          )}

          {/* ===== MAP — Only visible during IN_TRANSIT ===== */}
          {isInTransit && (
            <div className="bg-white rounded-2xl border border-[#E5E5E5] shadow-sm overflow-hidden">
              <div className="relative h-48 bg-gradient-to-br from-gray-100 to-gray-200">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="w-10 h-10 text-[#FF6B00]/40 mx-auto mb-2" />
                    <p className="text-sm font-medium text-[#6B7280]">Live Map</p>
                  </div>
                </div>
                {/* Pulsing driver dot */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                  <div className="relative">
                    <div className="w-12 h-12 bg-[#FF6B00]/20 rounded-full animate-ping absolute inset-0" />
                    <div className="w-12 h-12 bg-[#FF6B00] rounded-full flex items-center justify-center relative">
                      <div className="w-4 h-4 bg-white rounded-full" />
                    </div>
                  </div>
                </div>
                {/* Destination */}
                <div className="absolute bottom-3 left-3 bg-white rounded-xl shadow-md p-2.5 flex items-center gap-2">
                  <div className="w-7 h-7 bg-[#10B981] rounded-full flex items-center justify-center">
                    <MapPin className="w-3.5 h-3.5 text-white" />
                  </div>
                  <div>
                    <p className="text-[10px] text-[#6B7280]">Destination</p>
                    <p className="text-xs font-semibold text-[#1A1A1A]">
                      Zona {order.deliveryZone} — {order.deliveryPlace || zoneDescriptions[order.deliveryZone] || ""}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ===== HUSTLER CARD — Only when assigned ===== */}
          {!isSearching && order.hustlerName && (
            <div className="bg-white rounded-2xl border border-[#E5E5E5] shadow-sm p-5">
              <h3 className="text-sm font-bold text-[#1A1A1A] mb-4">Your Hustler</h3>
              <div className="flex items-center gap-4 mb-4">
                {/* First letter icon */}
                <div className="w-12 h-12 rounded-full bg-[#FF6B00] flex items-center justify-center text-white font-bold text-lg shrink-0">
                  {order.hustlerName.charAt(0).toUpperCase()}
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-[#1A1A1A]">{order.hustlerName}</h4>
                  <p className="text-xs text-gray-500 mt-0.5 font-bold">{order.hustlerPhone || "-"}</p>
                  <div className="flex items-center gap-1.5 mt-1">
                    <Star className="w-3.5 h-3.5 text-[#FFB800] fill-[#FFB800]" />
                    <span className="text-xs font-bold text-gray-600">4.8</span>
                  </div>
                </div>
              </div>
              <div className="flex gap-3">
                <Button
                  variant="primary-orange"
                  className="flex-1 gap-2 h-11"
                  onClick={() => {
                    if (order.hustlerPhone) {
                      window.location.href = `tel:${order.hustlerPhone}`
                    }
                  }}
                >
                  <Phone className="w-4 h-4" />
                  Call
                </Button>
                <Link href={`/chat/${orderId}`} className="flex-1">
                  <Button variant="outline" className="w-full gap-2 h-11 border-gray-200">
                    <MessageCircle className="w-4 h-4" />
                    Chat
                  </Button>
                </Link>
              </div>
            </div>
          )}

          {/* ===== ORDER DETAILS — Collapsible ===== */}
          <div className="bg-white rounded-2xl border border-[#E5E5E5] shadow-sm overflow-hidden">
            <button
              onClick={() => setDetailsExpanded(!detailsExpanded)}
              className="w-full flex items-center justify-between px-5 py-4"
            >
              <span className="font-semibold text-[#1A1A1A]">Order Details</span>
              {detailsExpanded ? (
                <ChevronUp className="w-5 h-5 text-[#6B7280]" />
              ) : (
                <ChevronDown className="w-5 h-5 text-[#6B7280]" />
              )}
            </button>

            {detailsExpanded && (
              <div className="px-5 pb-5 space-y-4 border-t border-gray-100 pt-4">
                {/* Merchant */}
                {order.merchantName && (
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-[#FFF3EB] rounded-xl flex items-center justify-center">
                      <span className="text-lg">🍽️</span>
                    </div>
                    <div>
                      <p className="font-semibold text-sm text-[#1A1A1A]">{order.merchantName}</p>
                      <p className="text-xs text-[#6B7280]">{order.orderType} order</p>
                    </div>
                  </div>
                )}

                {/* Items */}
                <div className="divide-y divide-gray-100">
                  {order.items.map((item, index) => (
                    <div key={index} className="flex items-center justify-between py-2 text-sm">
                      <span className="text-[#6B7280]">{item.quantity}x {item.name}</span>
                      <span className="font-medium text-[#1A1A1A]">{formatCurrency(item.price * item.quantity)}</span>
                    </div>
                  ))}
                </div>

                {/* Totals */}
                <div className="border-t border-dashed border-gray-200 pt-3 space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-[#6B7280]">Subtotal</span>
                    <span className="text-[#1A1A1A]">{formatCurrency(order.subtotal)}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-[#6B7280]">Delivery Fee</span>
                    <span className="text-[#1A1A1A]">{formatCurrency(order.deliveryFee)}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-[#6B7280]">Zone Fee (Zona {order.deliveryZone})</span>
                    <span className="text-[#1A1A1A]">{formatCurrency(order.zoneFee)}</span>
                  </div>
                  {order.discount > 0 && (
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-green-600">Discount</span>
                      <span className="text-green-600">-{formatCurrency(order.discount)}</span>
                    </div>
                  )}
                  <div className="flex items-center justify-between font-bold">
                    <span className="text-[#1A1A1A]">Total</span>
                    <span className="text-[#FF6B00]">{formatCurrency(order.total)}</span>
                  </div>
                </div>

                {/* Delivery Address */}
                <div className="bg-[#F5F5F5] rounded-xl p-4">
                  <p className="text-xs text-[#6B7280] mb-1 font-medium">Delivery Address</p>
                  <p className="text-sm text-[#1A1A1A]">
                    Zona {order.deliveryZone} — {zoneDescriptions[order.deliveryZone] || ""}
                    {order.deliveryPlace && `, ${order.deliveryPlace}`}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* ===== HELP ===== */}
          <button className="w-full flex items-center justify-center gap-2 py-3 text-[#6B7280] hover:text-[#1A1A1A] transition-colors">
            <HelpCircle className="w-5 h-5" />
            <span className="text-sm font-medium">Help & Support</span>
          </button>

        </div>
      </div>
    </div>
  )
}