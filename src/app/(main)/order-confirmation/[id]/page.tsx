"use client"

"use client"

import { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

// Types
interface OrderItem {
  name: string
  quantity: number
  price: number
}

interface OrderData {
  id: string
  orderNumber: string
  status: string
  items: OrderItem[]
  subtotal: number
  deliveryFee: number
  discount: number
  total: number
  estimatedTime: string
  merchantName: string
  driver: {
    name: string
    phone: string
    vehicle: string
    licensePlate: string
  } | null
}

export default function OrderConfirmationPage() {
  const params = useParams()
  const router = useRouter()
  const [showCheckmark, setShowCheckmark] = useState(false)
  const [showContent, setShowContent] = useState(false)

  // Mock order data
  const orderData: OrderData = {
    id: params.id as string,
    orderNumber: "ORD-12345",
    status: "CONFIRMED",
    items: [
      { name: "Nasi Goreng Jawa", quantity: 2, price: 25000 },
      { name: "Ayam Geprek", quantity: 1, price: 22000 },
      { name: "Es Teh Manis", quantity: 3, price: 8000 },
    ],
    subtotal: 74000,
    deliveryFee: 5000,
    discount: 0,
    total: 79000,
    estimatedTime: "25-35 menit",
    merchantName: "Warung Nusantara",
    driver: {
      name: "Budi Santoso",
      phone: "081234567891",
      vehicle: "Motorcycle",
      licensePlate: "B 1234 XYZ",
    },
  }

  useEffect(() => {
    // Animation sequence
    const checkmarkTimer = setTimeout(() => setShowCheckmark(true), 100)
    const contentTimer = setTimeout(() => setShowContent(true), 600)

    return () => {
      clearTimeout(checkmarkTimer)
      clearTimeout(contentTimer)
    }
  }, [])

  // Format currency
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(amount)
  }

  return (
    <div className="min-h-screen bg-[#FAFAFA]">
      {/* Success Animation Header */}
      <div
        className={`bg-[#00D9A5] px-6 py-12 text-center transition-all duration-500 ${
          showCheckmark ? "h-auto" : "h-48"
        }`}
      >
        <div
          className={`transition-all duration-500 ${
            showCheckmark
              ? "scale-100 opacity-100"
              : "scale-0 opacity-0"
          }`}
        >
          {/* Checkmark Circle */}
          <div className="relative w-24 h-24 mx-auto mb-6">
            <svg
              className="w-24 h-24"
              viewBox="0 0 100 100"
              fill="none"
            >
              <circle
                cx="50"
                cy="50"
                r="45"
                stroke="white"
                strokeWidth="4"
                fill="rgba(255,255,255,0.2)"
              />
              <path
                d="M30 50 L45 65 L70 35"
                stroke="white"
                strokeWidth="5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className={`transition-all duration-700 ${
                  showContent ? "opacity-100" : "opacity-0"
                }`}
                style={{
                  strokeDasharray: 60,
                  strokeDashoffset: showContent ? 0 : 60,
                }}
              />
            </svg>
          </div>

          <h1 className="text-2xl font-bold text-white mb-2">
            Pesanan Berhasil!
          </h1>
          <p className="text-white/80">
            Terima kasih telah memesan di SatSet
          </p>
        </div>
      </div>

      <div
        className={`max-w-lg mx-auto px-4 py-6 space-y-4 transition-all duration-700 ${
          showContent ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        {/* Order Number */}
        <Card className="text-center">
          <CardContent className="p-6">
            <p className="text-sm text-[#6B7280] mb-1">Nomor Pesanan</p>
            <h2 className="text-2xl font-bold text-[#FF6B00]">
              {orderData.orderNumber}
            </h2>
          </CardContent>
        </Card>

        {/* Estimated Time */}
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-[#FF6B00]/10 flex items-center justify-center">
                <svg
                  className="w-6 h-6 text-[#FF6B00]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <div>
                <p className="text-sm text-[#6B7280]">Estimasi Waktu</p>
                <p className="font-semibold text-[#1A1A1A]">
                  {orderData.estimatedTime}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Driver Info */}
        {orderData.driver && (
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-[#E5E5E5] flex items-center justify-center">
                  <svg
                    className="w-6 h-6 text-[#6B7280]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                    />
                  </svg>
                </div>
                <div className="flex-1">
                  <p className="text-sm text-[#6B7280]">Driver</p>
                  <p className="font-semibold text-[#1A1A1A]">
                    {orderData.driver.name}
                  </p>
                  <p className="text-xs text-[#9E9E9E]">
                    {orderData.driver.vehicle} • {orderData.driver.licensePlate}
                  </p>
                </div>
                <a
                  href={`tel:${orderData.driver.phone}`}
                  className="w-10 h-10 rounded-full bg-[#00D9A5] flex items-center justify-center"
                >
                  <svg
                    className="w-5 h-5 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                </a>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Order Summary */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Ringkasan Pesanan</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="space-y-2">
              {orderData.items.map((item, index) => (
                <div key={index} className="flex justify-between text-sm">
                  <span className="text-[#6B7280]">
                    {item.quantity}x {item.name}
                  </span>
                  <span className="text-[#1A1A1A]">
                    {formatCurrency(item.price * item.quantity)}
                  </span>
                </div>
              ))}
            </div>
            <div className="border-t border-[#E5E5E5] pt-3 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-[#6B7280]">Subtotal</span>
                <span className="text-[#1A1A1A]">
                  {formatCurrency(orderData.subtotal)}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-[#6B7280]">Biaya Delivery</span>
                <span className="text-[#1A1A1A]">
                  {formatCurrency(orderData.deliveryFee)}
                </span>
              </div>
              {orderData.discount > 0 && (
                <div className="flex justify-between text-sm">
                  <span className="text-[#00D9A5]">Diskon</span>
                  <span className="text-[#00D9A5]">
                    -{formatCurrency(orderData.discount)}
                  </span>
                </div>
              )}
              <div className="flex justify-between font-semibold pt-2 border-t border-[#E5E5E5]">
                <span className="text-[#1A1A1A]">Total</span>
                <span className="text-[#FF6B00]">
                  {formatCurrency(orderData.total)}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="space-y-3 pt-4">
          <Button
            variant="primary-orange"
            size="lg"
            className="w-full"
            onClick={() => router.push(`/orders/${orderData.id}`)}
          >
            Lacak Pesanan
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="w-full"
            onClick={() => router.push("/cart")}
          >
            Pesan Lagi
          </Button>
          <Button
            variant="ghost"
            size="lg"
            className="w-full text-[#6B7280]"
            onClick={() => router.push("/")}
          >
            Kembali ke Beranda
          </Button>
        </div>
      </div>
    </div>
  )
}

