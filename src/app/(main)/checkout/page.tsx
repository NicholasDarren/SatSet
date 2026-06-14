"use client"

"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"

// Types
interface CartItem {
  id: string
  name: string
  price: number
  quantity: number
  notes: string
}

interface DeliveryAddress {
  name: string
  phone: string
  address: string
  instructions: string
}

type PaymentMethod = "CASH" | "E_WALLET" | "BANK_TRANSFER" | "QRIS"
type DeliveryTime = "now" | "scheduled"

interface SplitBill {
  parts: number
  methods: PaymentMethod[]
}

// Mock data
const mockCartItems: CartItem[] = [
  { id: "1", name: "Nasi Goreng Jawa", price: 25000, quantity: 2, notes: "" },
  { id: "2", name: "Ayam Geprek", price: 22000, quantity: 1, notes: "Pedas sedang" },
  { id: "3", name: "Es Teh Manis", price: 8000, quantity: 3, notes: "" },
]

const mockAddress: DeliveryAddress = {
  name: "Nicholas Darren",
  phone: "081234567890",
  address: "Jl. Sudirman No. 123, Jakarta Selatan",
  instructions: "Dekat lampu merah, pojok kiri",
}

const paymentMethods: { id: PaymentMethod; name: string; icon: string }[] = [
  { id: "CASH", name: "Cash on Delivery", icon: "💵" },
  { id: "E_WALLET", name: "E-Wallet", icon: "📱" },
  { id: "BANK_TRANSFER", name: "Bank Transfer", icon: "🏦" },
  { id: "QRIS", name: "QRIS", icon: "📱‍" },
]

const eWallets = ["OVO", "GoPay", "DANA", "ShopeePay"]
const banks = ["BCA", "Mandiri", "BNI", "BRI"]

export default function CheckoutPage() {
  const router = useRouter()
  const [address] = useState<DeliveryAddress>(mockAddress)
  const [cartItems] = useState<CartItem[]>(mockCartItems)
  const [selectedPayment, setSelectedPayment] = useState<PaymentMethod>("CASH")
  const [selectedSubMethod, setSelectedSubMethod] = useState<string>("")
  const [deliveryTime, setDeliveryTime] = useState<DeliveryTime>("now")
  const [scheduledDate, setScheduledDate] = useState("")
  const [scheduledTime, setScheduledTime] = useState("")
  const [orderNotes, setOrderNotes] = useState("")
  const [isSplitBill, setIsSplitBill] = useState(false)
  const [splitBill, setSplitBill] = useState<SplitBill>({
    parts: 2,
    methods: ["CASH", "CASH"],
  })
  const [isProcessing, setIsProcessing] = useState(false)

  // Calculate totals
  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  )
  const deliveryFee = 5000
  const promoDiscount = 0
  const total = subtotal + deliveryFee - promoDiscount

  // Format currency
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(amount)
  }

  // Handle payment method selection
  const handlePaymentChange = (method: PaymentMethod) => {
    setSelectedPayment(method)
    setSelectedSubMethod("")
  }

  // Handle sub-method selection (e-wallet or bank)
  const handleSubMethodChange = (subMethod: string) => {
    setSelectedSubMethod(subMethod)
  }

  // Update split bill parts
  const updateSplitParts = (parts: number) => {
    const newMethods = [...splitBill.methods]
    while (newMethods.length < parts) {
      newMethods.push("CASH")
    }
    setSplitBill({ parts, methods: newMethods.slice(0, parts) })
  }

  // Update split bill method for a specific part
  const updateSplitMethod = (index: number, method: PaymentMethod) => {
    const newMethods = [...splitBill.methods]
    newMethods[index] = method
    setSplitBill({ ...splitBill, methods: newMethods })
  }

  // Calculate per-person amount for split bill
  const perPersonAmount = isSplitBill ? Math.ceil(total / splitBill.parts) : total

  // Handle order placement
  const handlePlaceOrder = async () => {
    setIsProcessing(true)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500))
    // Navigate to confirmation page with mock order ID
    router.push("/order-confirmation/ORD-12345")
  }

  return (
    <div className="min-h-screen bg-[#FAFAFA] pb-32">
      {/* Header */}
      <div className="bg-white border-b border-[#E5E5E5] px-4 py-4 sticky top-0 z-10">
        <div className="max-w-lg mx-auto">
          <h1 className="text-lg font-semibold text-[#1A1A1A]">Checkout</h1>
        </div>
      </div>

      <div className="max-w-lg mx-auto px-4 py-4 space-y-4">
        {/* Delivery Address */}
        <Card>
          <CardHeader className="pb-2">
            <div className="flex justify-between items-center">
              <CardTitle className="text-base">Alamat Pengiriman</CardTitle>
              <button className="text-[#FF6B00] text-sm font-medium hover:underline">
                Ubah
              </button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-1">
              <p className="font-medium text-[#1A1A1A]">{address.name}</p>
              <p className="text-sm text-[#6B7280]">{address.phone}</p>
              <p className="text-sm text-[#6B7280]">{address.address}</p>
              {address.instructions && (
                <p className="text-sm text-[#9E9E9E] italic">
                  Note: {address.instructions}
                </p>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Delivery Time */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Waktu Pengiriman</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex gap-3 mb-4">
              <button
                onClick={() => setDeliveryTime("now")}
                className={`flex-1 py-3 px-4 rounded-lg border-2 transition-colors ${
                  deliveryTime === "now"
                    ? "border-[#FF6B00] bg-[#FF6B00]/5"
                    : "border-[#E5E5E5] hover:border-[#D1D5DB]"
                }`}
              >
                <div className="text-center">
                  <svg
                    className={`w-6 h-6 mx-auto mb-1 ${
                      deliveryTime === "now"
                        ? "text-[#FF6B00]"
                        : "text-[#6B7280]"
                    }`}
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
                  <span
                    className={`text-sm font-medium ${
                      deliveryTime === "now"
                        ? "text-[#FF6B00]"
                        : "text-[#1A1A1A]"
                    }`}
                  >
                    Sekarang
                  </span>
                </div>
              </button>
              <button
                onClick={() => setDeliveryTime("scheduled")}
                className={`flex-1 py-3 px-4 rounded-lg border-2 transition-colors ${
                  deliveryTime === "scheduled"
                    ? "border-[#FF6B00] bg-[#FF6B00]/5"
                    : "border-[#E5E5E5] hover:border-[#D1D5DB]"
                }`}
              >
                <div className="text-center">
                  <svg
                    className={`w-6 h-6 mx-auto mb-1 ${
                      deliveryTime === "scheduled"
                        ? "text-[#FF6B00]"
                        : "text-[#6B7280]"
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                  <span
                    className={`text-sm font-medium ${
                      deliveryTime === "scheduled"
                        ? "text-[#FF6B00]"
                        : "text-[#1A1A1A]"
                    }`}
                  >
                    Jadwalkan
                  </span>
                </div>
              </button>
            </div>

            {deliveryTime === "scheduled" && (
              <div className="flex gap-3">
                <Input
                  type="date"
                  value={scheduledDate}
                  onChange={(e) => setScheduledDate(e.target.value)}
                  className="flex-1"
                />
                <Input
                  type="time"
                  value={scheduledTime}
                  onChange={(e) => setScheduledTime(e.target.value)}
                  className="flex-1"
                />
              </div>
            )}
          </CardContent>
        </Card>

        {/* Payment Method */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Metode Pembayaran</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {paymentMethods.map((method) => (
              <button
                key={method.id}
                onClick={() => handlePaymentChange(method.id)}
                className={`w-full flex items-center gap-3 p-3 rounded-lg border-2 transition-colors ${
                  selectedPayment === method.id
                    ? "border-[#FF6B00] bg-[#FF6B00]/5"
                    : "border-[#E5E5E5] hover:border-[#D1D5DB]"
                }`}
              >
                <span className="text-2xl">{method.icon}</span>
                <span className="font-medium text-[#1A1A1A]">{method.name}</span>
                <svg
                  className={`w-5 h-5 ml-auto ${
                    selectedPayment === method.id
                      ? "text-[#FF6B00]"
                      : "text-[#9E9E9E]"
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d={
                      selectedPayment === method.id
                        ? "M5 13l4 4L19 7"
                        : "M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                    }
                  />
                </svg>
              </button>
            ))}

            {/* Sub-method selection for E-Wallet */}
            {selectedPayment === "E_WALLET" && (
              <div className="pl-6 space-y-2">
                {eWallets.map((wallet) => (
                  <button
                    key={wallet}
                    onClick={() => handleSubMethodChange(wallet)}
                    className={`w-full flex items-center gap-3 p-3 rounded-lg border-2 transition-colors ${
                      selectedSubMethod === wallet
                        ? "border-[#FF6B00] bg-[#FF6B00]/5"
                        : "border-[#E5E5E5] hover:border-[#D1D5DB]"
                    }`}
                  >
                    <span className="font-medium text-[#1A1A1A]">{wallet}</span>
                    {selectedSubMethod === wallet && (
                      <svg
                        className="w-5 h-5 text-[#FF6B00] ml-auto"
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
                    )}
                  </button>
                ))}
              </div>
            )}

            {/* Sub-method selection for Bank Transfer */}
            {selectedPayment === "BANK_TRANSFER" && (
              <div className="pl-6 space-y-2">
                {banks.map((bank) => (
                  <button
                    key={bank}
                    onClick={() => handleSubMethodChange(bank)}
                    className={`w-full flex items-center gap-3 p-3 rounded-lg border-2 transition-colors ${
                      selectedSubMethod === bank
                        ? "border-[#FF6B00] bg-[#FF6B00]/5"
                        : "border-[#E5E5E5] hover:border-[#D1D5DB]"
                    }`}
                  >
                    <span className="font-medium text-[#1A1A1A]">{bank}</span>
                    {selectedSubMethod === bank && (
                      <svg
                        className="w-5 h-5 text-[#FF6B00] ml-auto"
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
                    )}
                  </button>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Split Bill Option */}
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-[#1A1A1A]">Bagikan Pembayaran</p>
                <p className="text-sm text-[#6B7280]">
                  Bagi jadi beberapa bagian
                </p>
              </div>
              <button
                onClick={() => setIsSplitBill(!isSplitBill)}
                className={`w-12 h-7 rounded-full transition-colors relative ${
                  isSplitBill ? "bg-[#FF6B00]" : "bg-[#E5E5E5]"
                }`}
              >
                <span
                  className={`absolute top-1 w-5 h-5 rounded-full bg-white shadow transition-transform ${
                    isSplitBill ? "translate-x-6" : "translate-x-1"
                  }`}
                />
              </button>
            </div>

            {isSplitBill && (
              <div className="mt-4 space-y-4">
                <div className="flex gap-2">
                  {[2, 3, 4].map((num) => (
                    <button
                      key={num}
                      onClick={() => updateSplitParts(num)}
                      className={`flex-1 py-2 px-3 rounded-lg border-2 text-sm font-medium transition-colors ${
                        splitBill.parts === num
                          ? "border-[#FF6B00] bg-[#FF6B00]/5 text-[#FF6B00]"
                          : "border-[#E5E5E5] text-[#6B7280] hover:border-[#D1D5DB]"
                      }`}
                    >
                      {num} Bagian
                    </button>
                  ))}
                </div>

                <div className="space-y-2">
                  {Array.from({ length: splitBill.parts }).map((_, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <span className="text-sm text-[#6B7280] w-16">
                        Bagian {index + 1}
                      </span>
                      <select
                        value={splitBill.methods[index]}
                        onChange={(e) =>
                          updateSplitMethod(index, e.target.value as PaymentMethod)
                        }
                        className="flex-1 h-10 px-3 rounded-lg border border-[#E5E5E5] text-sm focus:outline-none focus:ring-2 focus:ring-[#FF6B00]"
                      >
                        <option value="CASH">Cash on Delivery</option>
                        <option value="E_WALLET">E-Wallet</option>
                        <option value="BANK_TRANSFER">Bank Transfer</option>
                        <option value="QRIS">QRIS</option>
                      </select>
                      <span className="text-sm font-medium text-[#1A1A1A]">
                        {formatCurrency(perPersonAmount)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Order Notes */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Catatan Pesanan</CardTitle>
          </CardHeader>
          <CardContent>
            <textarea
              value={orderNotes}
              onChange={(e) => setOrderNotes(e.target.value)}
              placeholder="Tambahkan catatan untuk merchant..."
              className="w-full px-3 py-2 text-sm border border-[#E5E5E5] rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-[#FF6B00] focus:ring-offset-1 transition-shadow"
              rows={3}
            />
          </CardContent>
        </Card>

        {/* Order Summary */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Ringkasan Pesanan</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {cartItems.map((item) => (
              <div key={item.id} className="flex justify-between text-sm">
                <span className="text-[#6B7280]">
                  {item.quantity}x {item.name}
                </span>
                <span className="text-[#1A1A1A]">
                  {formatCurrency(item.price * item.quantity)}
                </span>
              </div>
            ))}
            <div className="border-t border-[#E5E5E5] pt-3 flex justify-between text-sm">
              <span className="text-[#6B7280]">Subtotal</span>
              <span className="text-[#1A1A1A]">{formatCurrency(subtotal)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-[#6B7280]">Biaya Delivery</span>
              <span className="text-[#1A1A1A]">{formatCurrency(deliveryFee)}</span>
            </div>
            {promoDiscount > 0 && (
              <div className="flex justify-between text-sm">
                <span className="text-[#00D9A5]">Diskon Promo</span>
                <span className="text-[#00D9A5]">
                  -{formatCurrency(promoDiscount)}
                </span>
              </div>
            )}
            <div className="border-t border-[#E5E5E5] pt-3 flex justify-between">
              <span className="font-semibold text-[#1A1A1A]">Total</span>
              <span className="font-bold text-lg text-[#FF6B00]">
                {formatCurrency(total)}
              </span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Fixed Bottom - Place Order Button */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-[#E5E5E5] p-4">
        <div className="max-w-lg mx-auto">
          <Button
            variant="primary-orange"
            size="lg"
            className="w-full"
            onClick={handlePlaceOrder}
            isLoading={isProcessing}
          >
            Buat Pesanan - {formatCurrency(total)}
          </Button>
        </div>
      </div>
    </div>
  )
}
