"use client"

"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

// Types
type PaymentStatus = "pending" | "success" | "failed" | "expired"

interface OrderSummary {
  subtotal: number
  deliveryFee: number
  tax: number
  discount: number
  total: number
}

interface PaymentMethod {
  id: string
  name: string
  type: "BANK" | "EWALLET" | "QRIS"
  icon: string
}

// Payment methods data
const paymentMethods: PaymentMethod[] = [
  { id: "bca", name: "BCA", type: "BANK", icon: "🏦" },
  { id: "mandiri", name: "Mandiri", type: "BANK", icon: "🏦" },
  { id: "bni", name: "BNI", type: "BANK", icon: "🏦" },
  { id: "bri", name: "BRI", type: "BANK", icon: "🏦" },
  { id: "ovo", name: "OVO", type: "EWALLET", icon: "📱" },
  { id: "gopay", name: "GoPay", type: "EWALLET", icon: "📱" },
  { id: "dana", name: "DANA", type: "EWALLET", icon: "📱" },
  { id: "shopeepay", name: "ShopeePay", type: "EWALLET", icon: "📱" },
  { id: "qris", name: "QRIS", type: "QRIS", icon: "📱‍" },
]

// Mock order summary
const mockOrderSummary: OrderSummary = {
  subtotal: 82000,
  deliveryFee: 5000,
  tax: 6960,
  discount: 10000,
  total: 83960,
}

// Payment instructions for each method
const paymentInstructions: Record<string, string[]> = {
  bca: [
    "Buka aplikasi BCA mobile atau internet banking",
    "Pilih menu 'Transfer' > 'Ke Rekening BCA'",
    "Masukkan nomor Virtual Account di atas",
    "Masukkan jumlah pembayaran sesuai total",
    "Ikuti instruksi untuk menyelesaikan pembayaran",
  ],
  mandiri: [
    "Buka aplikasi Livin' by Mandiri",
    "Pilih menu 'Pembayaran' > 'Virtual Account'",
    "Masukkan nomor Virtual Account di atas",
    "Masukkan jumlah pembayaran sesuai total",
    "Konfirmasi dan selesaikan pembayaran",
  ],
  bni: [
    "Buka aplikasi BNI Mobile Banking",
    "Pilih menu 'Transfer' > 'Virtual Account Billing'",
    "Masukkan nomor Virtual Account di atas",
    "Masukkan jumlah pembayaran sesuai total",
    "Lanjutkan dan konfirmasi pembayaran",
  ],
  bri: [
    "Buka aplikasi BRImo",
    "Pilih menu 'Pembayaran' > 'BRIVA'",
    "Masukkan nomor Virtual Account di atas",
    "Masukkan jumlah pembayaran sesuai total",
    "Validasi dan selesaikan pembayaran",
  ],
  ovo: [
    "Buka aplikasi OVO",
    "Pilih menu 'Bayar' > 'Virtual Account'",
    "Masukkan nomor Virtual Account di atas",
    "Periksa jumlah pembayaran",
    "Masukkan PIN OVO untuk confirm",
  ],
  gopay: [
    "Buka aplikasi GoPay",
    "Pilih menu 'Bayar' > 'Tap GoPay & Bayar'",
    "Scan atau masukkan nomor Virtual Account",
    "Periksa detail pembayaran",
    "Konfirmasi dengan PIN GoPay",
  ],
  dana: [
    "Buka aplikasi DANA",
    "Pilih menu 'Bayar' > 'Virtual Account'",
    "Masukkan nomor Virtual Account di atas",
    "Periksa jumlah pembayaran",
    "Masukkan PIN DANA untuk confirm",
  ],
  shopeepay: [
    "Buka aplikasi ShopeePay",
    "Pilih menu 'Bayar' > 'Virtual Account'",
    "Masukkan nomor Virtual Account di atas",
    "Periksa detail pembayaran",
    "Konfirmasi dengan PIN ShopeePay",
  ],
  qris: [
    "Buka aplikasi e-wallet atau mobile banking",
    "Pilih menu 'Scan QR' atau 'QRIS'",
    "Scan kode QR yang ditampilkan",
    "Periksa jumlah pembayaran",
    "Konfirmasi pembayaran di aplikasi",
  ],
}

// Format currency
const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(amount)
}

// Generate fake VA number
const generateVANumber = (method: string): string => {
  const prefixes: Record<string, string> = {
    bca: "1234567890",
    mandiri: "8876543210",
    bni: "9988776655",
    bri: "5544332211",
    ovo: "1122334455",
    gopay: "6677889900",
    dana: "1199887766",
    shopeepay: "3344556677",
  }
  return prefixes[method] || "0000000000"
}

export default function PaymentPage() {
  const router = useRouter()
  const [selectedMethod, setSelectedMethod] = useState<string>("bca")
  const [timeLeft, setTimeLeft] = useState(15 * 60) // 15 minutes in seconds
  const [expandedMethod, setExpandedMethod] = useState<string | null>(null)
  const [paymentStatus, setPaymentStatus] = useState<PaymentStatus>("pending")
  const [showConfirmation, setShowConfirmation] = useState(false)

  // Countdown timer
  useEffect(() => {
    if (timeLeft > 0 && paymentStatus === "pending") {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000)
      return () => clearTimeout(timer)
    } else if (timeLeft === 0 && paymentStatus === "pending") {
      setPaymentStatus("expired")
    }
  }, [timeLeft, paymentStatus])

  // Format time
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
  }

  // Check if time is running low (< 5 minutes)
  const isTimeLow = timeLeft < 5 * 60

  // Handle method selection
  const handleSelectMethod = (methodId: string) => {
    setSelectedMethod(methodId)
    setExpandedMethod(null)
  }

  // Toggle instructions accordion
  const toggleInstructions = (methodId: string) => {
    setExpandedMethod(expandedMethod === methodId ? null : methodId)
  }

  // Handle cancel
  const handleCancel = () => {
    router.back()
  }

  // Handle confirm payment
  const handleConfirmPayment = () => {
    setShowConfirmation(true)
    // Simulate payment processing
    setTimeout(() => {
      setPaymentStatus("success")
    }, 2000)
  }

  // Handle done (after success)
  const handleDone = () => {
    router.push("/orders")
  }

  // If payment successful
  if (paymentStatus === "success") {
    return (
      <div className="min-h-screen bg-[#FAFAFA] flex items-center justify-center p-4">
        <Card className="max-w-md w-full">
          <CardContent className="pt-6 pb-6 text-center">
            <div className="w-16 h-16 bg-[#00D9A5]/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg
                className="w-8 h-8 text-[#00D9A5]"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            <h2 className="text-xl font-semibold text-[#1A1A1A] mb-2">
              Pembayaran Berhasil!
            </h2>
            <p className="text-sm text-[#6B7280] mb-6">
              Pesanan kamu sedang diproses oleh merchant
            </p>
            <div className="bg-[#FAFAFA] rounded-lg p-4 mb-6">
              <p className="text-xs text-[#6B7280] mb-1">Order ID</p>
              <p className="text-sm font-medium text-[#1A1A1A]">ORD-12345</p>
            </div>
            <Button
              variant="primary-orange"
              size="lg"
              className="w-full"
              onClick={handleDone}
            >
              Lihat Pesanan
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  // If payment expired
  if (paymentStatus === "expired") {
    return (
      <div className="min-h-screen bg-[#FAFAFA] flex items-center justify-center p-4">
        <Card className="max-w-md w-full">
          <CardContent className="pt-6 pb-6 text-center">
            <div className="w-16 h-16 bg-[#FF3B3B]/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg
                className="w-8 h-8 text-[#FF3B3B]"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </div>
            <h2 className="text-xl font-semibold text-[#1A1A1A] mb-2">
              Pembayaran Kadaluarsa
            </h2>
            <p className="text-sm text-[#6B7280] mb-6">
              Waktu pembayaran telah habis. Silakan buat pesanan baru.
            </p>
            <Button
              variant="primary-orange"
              size="lg"
              className="w-full"
              onClick={() => router.push("/cart")}
            >
              Kembali ke Keranjang
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  // Loading state while processing
  if (showConfirmation) {
    return (
      <div className="min-h-screen bg-[#FAFAFA] flex items-center justify-center p-4">
        <Card className="max-w-md w-full">
          <CardContent className="pt-6 pb-6 text-center">
            <div className="w-16 h-16 border-4 border-[#FF6B00] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-[#1A1A1A] mb-2">
              Memproses Pembayaran...
            </h2>
            <p className="text-sm text-[#6B7280]">
              Mohon tunggu beberapa saat
            </p>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#FAFAFA] pb-32">
      {/* Header */}
      <div className="bg-white border-b border-[#E5E5E5] px-4 py-4 sticky top-0 z-10">
        <div className="max-w-lg mx-auto flex items-center justify-between">
          <button onClick={handleCancel} className="p-2 -ml-2">
            <svg
              className="w-6 h-6 text-[#1A1A1A]"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>
          <h1 className="text-lg font-semibold text-[#1A1A1A]">Pembayaran</h1>
          <div className="w-10" />
        </div>
      </div>

      <div className="max-w-lg mx-auto px-4 py-4 space-y-4">
        {/* Countdown Timer */}
        <Card className={`${isTimeLow ? "border-[#FF3B3B]" : "border-[#E5E5E5]"}`}>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  isTimeLow ? "bg-[#FF3B3B]/10" : "bg-[#FF6B00]/10"
                }`}>
                  <svg
                    className={`w-5 h-5 ${isTimeLow ? "text-[#FF3B3B]" : "text-[#FF6B00]"}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-sm text-[#6B7280]">Waktu tersisa</p>
                  <p className={`text-lg font-semibold ${isTimeLow ? "text-[#FF3B3B]" : "text-[#1A1A1A]"}`}>
                    {formatTime(timeLeft)}
                  </p>
                </div>
              </div>
              {isTimeLow && (
                <span className="text-xs text-[#FF3B3B] font-medium bg-[#FF3B3B]/10 px-2 py-1 rounded-full">
                  Segera Bayar!
                </span>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Order Summary */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Ringkasan Pesanan</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-[#6B7280]">Subtotal</span>
              <span className="text-[#1A1A1A]">{formatCurrency(mockOrderSummary.subtotal)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-[#6B7280]">Biaya Delivery</span>
              <span className="text-[#1A1A1A]">{formatCurrency(mockOrderSummary.deliveryFee)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-[#6B7280]">Pajak (8.5%)</span>
              <span className="text-[#1A1A1A]">{formatCurrency(mockOrderSummary.tax)}</span>
            </div>
            {mockOrderSummary.discount > 0 && (
              <div className="flex justify-between text-sm">
                <span className="text-[#00D9A5]">Diskon</span>
                <span className="text-[#00D9A5]">-{formatCurrency(mockOrderSummary.discount)}</span>
              </div>
            )}
            <div className="border-t border-[#E5E5E5] pt-3 flex justify-between">
              <span className="font-semibold text-[#1A1A1A]">Total</span>
              <span className="font-bold text-lg text-[#FF6B00]">
                {formatCurrency(mockOrderSummary.total)}
              </span>
            </div>
          </CardContent>
        </Card>

        {/* Virtual Account / QRIS Display */}
        {(selectedMethod === "bca" || selectedMethod === "mandiri" ||
          selectedMethod === "bni" || selectedMethod === "bri") && (
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Nomor Virtual Account</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="bg-[#FAFAFA] rounded-lg p-4 text-center">
                <p className="text-xs text-[#6B7280] mb-1">
                  {paymentMethods.find(m => m.id === selectedMethod)?.name}
                </p>
                <p className="text-xl font-semibold text-[#1A1A1A] tracking-wider">
                  {generateVANumber(selectedMethod)}
                </p>
              </div>
              <p className="text-xs text-[#6B7280] mt-3 text-center">
                Salin nomor ini dan lakukan pembayaran melalui aplikasi {paymentMethods.find(m => m.id === selectedMethod)?.name}
              </p>
            </CardContent>
          </Card>
        )}

        {/* QRIS Display */}
        {selectedMethod === "qris" && (
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Scan QR Code</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="bg-[#E5E5E5] rounded-lg p-8 flex flex-col items-center justify-center">
                <div className="bg-white w-48 h-48 rounded-lg flex items-center justify-center border-2 border-dashed border-[#E5E5E5]">
                  <div className="text-center">
                    <svg
                      className="w-12 h-12 text-[#6B7280] mx-auto mb-2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z"
                      />
                    </svg>
                    <p className="text-sm text-[#6B7280]">QR Code</p>
                  </div>
                </div>
              </div>
              <p className="text-xs text-[#6B7280] mt-3 text-center">
                Scan QR code menggunakan aplikasi e-wallet atau mobile banking
              </p>
            </CardContent>
          </Card>
        )}

        {/* E-Wallet VA Display */}
        {(selectedMethod === "ovo" || selectedMethod === "gopay" ||
          selectedMethod === "dana" || selectedMethod === "shopeepay") && (
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Nomor Virtual Account</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="bg-[#FAFAFA] rounded-lg p-4 text-center">
                <p className="text-xs text-[#6B7280] mb-1">
                  {paymentMethods.find(m => m.id === selectedMethod)?.name}
                </p>
                <p className="text-xl font-semibold text-[#1A1A1A] tracking-wider">
                  {generateVANumber(selectedMethod)}
                </p>
              </div>
              <p className="text-xs text-[#6B7280] mt-3 text-center">
                Buka aplikasi {paymentMethods.find(m => m.id === selectedMethod)?.name} dan pilih Bayar dengan Virtual Account
              </p>
            </CardContent>
          </Card>
        )}

        {/* Payment Method Selection */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Pilih Metode Pembayaran</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-3 gap-2">
              {paymentMethods.map((method) => (
                <button
                  key={method.id}
                  onClick={() => handleSelectMethod(method.id)}
                  className={`p-3 rounded-lg border-2 transition-colors flex flex-col items-center gap-1 ${
                    selectedMethod === method.id
                      ? "border-[#FF6B00] bg-[#FF6B00]/5"
                      : "border-[#E5E5E5] hover:border-[#D1D5DB]"
                  }`}
                >
                  <span className="text-2xl">{method.icon}</span>
                  <span className={`text-xs font-medium ${
                    selectedMethod === method.id ? "text-[#FF6B00]" : "text-[#6B7280]"
                  }`}>
                    {method.name}
                  </span>
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Payment Instructions Accordion */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Cara Pembayaran</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <button
              onClick={() => toggleInstructions(selectedMethod)}
              className="w-full flex items-center justify-between p-3 bg-[#FAFAFA] rounded-lg hover:bg-[#F0F0F0] transition-colors"
            >
              <span className="text-sm font-medium text-[#1A1A1A]">
                Instruksi Pembayaran {paymentMethods.find(m => m.id === selectedMethod)?.name}
              </span>
              <svg
                className={`w-5 h-5 text-[#6B7280] transition-transform ${
                  expandedMethod === selectedMethod ? "rotate-180" : ""
                }`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>

            {expandedMethod === selectedMethod && (
              <div className="bg-[#FAFAFA] rounded-lg p-4">
                <ol className="space-y-2">
                  {paymentInstructions[selectedMethod]?.map((step, index) => (
                    <li key={index} className="flex gap-3 text-sm">
                      <span className="flex-shrink-0 w-6 h-6 bg-[#FF6B00] text-white rounded-full flex items-center justify-center text-xs font-medium">
                        {index + 1}
                      </span>
                      <span className="text-[#6B7280] pt-0.5">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Fixed Bottom - Action Buttons */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-[#E5E5E5] p-4">
        <div className="max-w-lg mx-auto flex gap-3">
          <Button
            variant="secondary"
            size="lg"
            className="flex-1"
            onClick={handleCancel}
          >
            Batalkan
          </Button>
          <Button
            variant="primary-orange"
            size="lg"
            className="flex-1"
            onClick={handleConfirmPayment}
          >
            Konfirmasi Pembayaran
          </Button>
        </div>
      </div>
    </div>
  )
}