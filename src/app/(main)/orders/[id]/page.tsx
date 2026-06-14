"use client"

import { useParams, useRouter } from "next/navigation"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Star } from "lucide-react"

type OrderStatusStep =
  | "PENDING"
  | "CONFIRMED"
  | "PREPARING"
  | "PICKED_UP"
  | "ON_THE_WAY"
  | "IN_TRANSIT"
  | "DELIVERED"
  | "CANCELLED"

const statusSteps: { key: OrderStatusStep; label: string; icon: string }[] = [
  { key: "PENDING", label: "Order Placed", icon: "📋" },
  { key: "CONFIRMED", label: "Confirmed", icon: "✅" },
  { key: "PREPARING", label: "Preparing", icon: "👨‍🍳" },
  { key: "PICKED_UP", label: "Picked Up", icon: "📦" },
  { key: "IN_TRANSIT", label: "In Transit", icon: "🏍️" },
  { key: "DELIVERED", label: "Delivered", icon: "🏠" },
]

export default function OrderDetailPage() {
  const params = useParams()
  const router = useRouter()
  const orderId = params.id as string

  const [order, setOrder] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [showCancelModal, setShowCancelModal] = useState(false)
  const [isCancelling, setIsCancelling] = useState(false)

  // Review states
  const [rating, setRating] = useState(0)
  const [hoverRating, setHoverRating] = useState(0)
  const [reviewText, setReviewText] = useState("")
  const [isSubmittingReview, setIsSubmittingReview] = useState(false)
  const [isReviewSubmitted, setIsReviewSubmitted] = useState(false)

  useEffect(() => {
    if (!orderId) return
    fetch(`/api/orders/${orderId}`)
      .then(r => r.json())
      .then(json => {
        if (json.success) setOrder(json.data)
      })
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [orderId])

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(amount)
  }

  const formatDate = (dateStr: string) => {
    const d = new Date(dateStr)
    return d.toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" }) +
      ", " +
      d.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" })
  }

  const getCurrentStepIndex = (status: string) => {
    if (status === "CANCELLED") return -1
    const idx = statusSteps.findIndex(s => s.key === status)
    return idx >= 0 ? idx : 0
  }

  const handleCancelOrder = async () => {
    setIsCancelling(true)
    try {
      await fetch(`/api/orders/${orderId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: "CANCELLED" }),
      })
      router.push("/orders")
    } catch {
      setIsCancelling(false)
    }
  }

  const renderStatusTimeline = (status: string) => {
    const currentStepIndex = getCurrentStepIndex(status)

    if (currentStepIndex === -1) {
      return (
        <div className="flex items-center justify-center py-4">
          <span className="text-lg font-medium text-[#FF3B3B]">Pesanan Dibatalkan</span>
        </div>
      )
    }

    return (
      <div className="relative py-4 px-2 overflow-hidden">
        <div className="absolute top-[36px] left-[8%] right-[8%] h-1 bg-gray-100 -translate-y-1/2 rounded-full overflow-hidden">
          <div
            className="h-full bg-[#10B981] transition-all duration-500"
            style={{ width: `${(currentStepIndex / (statusSteps.length - 1)) * 100}%` }}
          />
        </div>
        <div className="relative flex justify-between w-full">
          {statusSteps.map((step, index) => {
            const isCompleted = index < currentStepIndex || (currentStepIndex === statusSteps.length - 1 && index === currentStepIndex)
            const isCurrent = index === currentStepIndex && currentStepIndex !== statusSteps.length - 1
            return (
              <div key={step.key} className="flex flex-col items-center flex-1 min-w-0">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 text-sm font-bold relative z-10 transition-all duration-300 ${
                  isCompleted ? "bg-[#10B981] text-white shadow-md shadow-green-500/10"
                  : isCurrent ? "bg-[#FF6B00] text-white shadow-lg shadow-orange-500/20 ring-4 ring-[#FF6B00]/20 animate-pulse"
                  : "bg-gray-100 text-gray-400"
                }`}>
                  {isCompleted ? (
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  ) : (
                    <span className="text-base leading-none">{step.icon}</span>
                  )}
                </div>
                <span className={`mt-2.5 text-[8px] sm:text-xs font-bold text-center leading-tight max-w-[65px] sm:max-w-[85px] break-words whitespace-normal transition-colors duration-200 ${
                  isCompleted || isCurrent ? "text-gray-900" : "text-gray-400"
                }`}>
                  {step.label}
                </span>
              </div>
            )
          })}
        </div>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F5F5F5] flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-[#FF6B00] border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  if (!order) {
    return (
      <div className="min-h-screen bg-[#F5F5F5] flex flex-col items-center justify-center p-6 text-center">
        <div className="text-6xl mb-4">📦</div>
        <h2 className="text-xl font-bold text-gray-800">Order Not Found</h2>
        <button onClick={() => router.push("/orders")} className="mt-6 bg-[#FF6B00] text-white font-bold text-sm px-6 py-3 rounded-2xl">
          Back to Orders
        </button>
      </div>
    )
  }

  const hustlerName = order.hustler?.user?.name || null
  const hustlerPhone = order.hustler?.user?.phone || null
  const canCancel = order.status === "PENDING" || order.status === "CONFIRMED"
  const deliveryAddress = order.deliveryAddress || "-"
  const paymentMethodLabel = order.paymentMethod === "CASH" ? "Cash on Delivery" : order.paymentMethod || "-"
  const discount = Math.max(0, (order.subtotal + order.deliveryFee) - order.total)

  return (
    <div className="min-h-screen bg-[#F5F5F5] pb-32">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white border-b border-[#E0E0E0] shadow-sm">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center gap-3">
          <button
            onClick={() => router.back()}
            className="w-10 h-10 rounded-full hover:bg-gray-100 flex items-center justify-center -ml-2 transition-colors"
          >
            <svg className="w-6 h-6 text-[#1A1A1A]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <div>
            <h1 className="text-lg font-bold text-[#1A1A1A] leading-tight">Detail Pesanan</h1>
            <p className="text-xs font-semibold text-[#6B7280] mt-0.5">{order.orderNumber}</p>
          </div>
        </div>
      </header>

      <div className="relative">
        {/* Decorations */}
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

        <div className="max-w-2xl mx-auto px-4 py-6 relative z-20 space-y-4">

          {/* Status Timeline */}
          <Card>{renderStatusTimeline(order.status)}</Card>

          {/* Order Info */}
          <Card>
            <CardContent className="p-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-[#6B7280]">Tanggal & Waktu</p>
                  <p className="font-medium text-[#1A1A1A]">{formatDate(order.createdAt)}</p>
                </div>
                <div>
                  <p className="text-sm text-[#6B7280]">Merchant</p>
                  <p className="font-medium text-[#1A1A1A]">{order.merchant?.name || "-"}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Delivery Address */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Alamat Pengiriman</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-[#1A1A1A]">{deliveryAddress}</p>
            </CardContent>
          </Card>

          {/* Items */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Item Pesanan</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {(order.items || []).map((item: any, index: number) => (
                <div key={index} className="flex justify-between">
                  <div className="flex-1">
                    <p className="text-[#1A1A1A]">{item.quantity}x {item.menuItem?.name || "Item"}</p>
                    {item.notes && <p className="text-sm text-[#9E9E9E] italic">Note: {item.notes}</p>}
                  </div>
                  <p className="text-[#1A1A1A] font-medium">{formatCurrency(item.price * item.quantity)}</p>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Payment Summary */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Ringkasan Pembayaran</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-[#6B7280]">Subtotal</span>
                <span className="text-[#1A1A1A]">{formatCurrency(order.subtotal)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-[#6B7280]">Biaya Delivery</span>
                <span className="text-[#1A1A1A]">{formatCurrency(order.deliveryFee)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-sm">
                  <span className="text-[#00D9A5]">Diskon</span>
                  <span className="text-[#00D9A5]">-{formatCurrency(discount)}</span>
                </div>
              )}
              <div className="border-t border-[#E5E5E5] pt-3 flex justify-between">
                <span className="font-semibold text-[#1A1A1A]">Total</span>
                <span className="font-bold text-lg text-[#FF6B00]">{formatCurrency(order.total)}</span>
              </div>
              <div className="flex justify-between text-sm pt-2 border-t border-[#E5E5E5]">
                <span className="text-[#6B7280]">Metode Pembayaran</span>
                <span className="text-[#1A1A1A]">{paymentMethodLabel}</span>
              </div>
            </CardContent>
          </Card>

          {/* Hustler Info */}
          {hustlerName && (
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Info Hustler</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full bg-[#FF6B00] flex items-center justify-center text-white font-bold text-xl">
                    {hustlerName.charAt(0).toUpperCase()}
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-[#1A1A1A]">{hustlerName}</p>
                    {hustlerPhone && (
                      <a href={`tel:${hustlerPhone}`} className="text-sm text-[#FF6B00] font-medium">
                        {hustlerPhone}
                      </a>
                    )}
                  </div>
                  {hustlerPhone && (
                    <div className="flex gap-2">
                      <a href={`tel:${hustlerPhone}`} className="w-12 h-12 rounded-full bg-[#00D9A5] flex items-center justify-center">
                        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                        </svg>
                      </a>
                      <a href={`/chat/${orderId}`} className="w-12 h-12 rounded-full bg-[#FF6B00] flex items-center justify-center">
                        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                        </svg>
                      </a>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Rate & Review */}
          {order.status === "DELIVERED" && (
            <Card className="border-[#E5E5E5] shadow-sm">
              <CardHeader className="pb-2">
                <CardTitle className="text-base font-bold text-[#1A1A1A]">Ulas Pengalaman Anda</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {!isReviewSubmitted ? (
                  <div className="space-y-4">
                    <p className="text-xs text-[#6B7280] font-semibold leading-relaxed">
                      Berikan penilaian untuk pelayanan Hustler {hustlerName ? `${hustlerName}` : ""} dalam pesanan ini:
                    </p>
                    <div className="flex items-center gap-2 py-1 justify-center">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button key={star} type="button" onClick={() => setRating(star)}
                          onMouseEnter={() => setHoverRating(star)} onMouseLeave={() => setHoverRating(0)}
                          className="transition-transform active:scale-95 focus:outline-none">
                          <Star className={`w-8 h-8 transition-colors ${star <= (hoverRating || rating) ? "text-[#FFB800] fill-[#FFB800]" : "text-gray-200 fill-transparent"}`} />
                        </button>
                      ))}
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-gray-700">Tulis Ulasan (Opsional)</label>
                      <textarea value={reviewText} onChange={(e) => setReviewText(e.target.value)}
                        placeholder="Bagaimana pelayanan kurir Anda?" rows={3}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#FF6B00] focus:ring-2 focus:ring-orange-100 outline-none text-sm font-semibold transition-all resize-none bg-white text-gray-800" />
                    </div>
                    <Button variant="primary-orange" className="w-full h-11 text-xs font-bold rounded-xl active:scale-[0.98] transition-transform"
                      disabled={rating === 0 || isSubmittingReview}
                      onClick={async () => {
                        setIsSubmittingReview(true)
                        await new Promise(r => setTimeout(r, 1000))
                        setIsSubmittingReview(false)
                        setIsReviewSubmitted(true)
                      }}>
                      {isSubmittingReview ? (
                        <span className="flex items-center gap-1.5 justify-center">
                          <span className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          Mengirim Ulasan...
                        </span>
                      ) : "Kirim Ulasan"}
                    </Button>
                  </div>
                ) : (
                  <div className="bg-green-50 border border-green-200 rounded-2xl p-4 text-center">
                    <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-3 text-white font-bold text-lg">✓</div>
                    <h4 className="text-sm font-bold text-gray-900">Ulasan Berhasil Dikirim!</h4>
                    <div className="flex items-center gap-1 justify-center mt-2 mb-1.5">
                      {[1,2,3,4,5].map(star => (
                        <Star key={star} className={`w-4 h-4 ${star <= rating ? "text-[#FFB800] fill-[#FFB800]" : "text-gray-200"}`} />
                      ))}
                    </div>
                    <p className="text-xs text-gray-500 font-semibold leading-relaxed mt-1">Terima kasih atas ulasan Anda!</p>
                  </div>
                )}
              </CardContent>
            </Card>
          )}

          {/* Actions */}
          <div className="space-y-3 pt-4">
            {canCancel && (
              <Button variant="outline" size="lg" className="w-full border-[#FF3B3B] text-[#FF3B3B] hover:bg-[#FF3B3B]/5" onClick={() => setShowCancelModal(true)}>
                Batalkan Pesanan
              </Button>
            )}
            <Button variant="secondary" size="lg" className="w-full" onClick={() => router.push("/cart")}>
              Pesan Lagi
            </Button>
          </div>
        </div>
      </div>

      {/* Cancel Modal */}
      {showCancelModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-sm p-6">
            <div className="text-center mb-6">
              <div className="w-16 h-16 rounded-full bg-[#FF3B3B]/10 flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-[#FF3B3B]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-[#1A1A1A] mb-2">Batalkan Pesanan?</h3>
              <p className="text-sm text-[#6B7280]">Apakah kamu yakin ingin membatalkan pesanan ini? Tindakan ini tidak dapat dibatalkan.</p>
            </div>
            <div className="flex gap-3">
              <Button variant="outline" size="lg" className="flex-1" onClick={() => setShowCancelModal(false)}>Tidak</Button>
              <Button variant="primary-orange" size="lg" className="flex-1 bg-[#FF3B3B] hover:bg-[#E63535]" onClick={handleCancelOrder} isLoading={isCancelling}>
                Ya, Batalkan
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
