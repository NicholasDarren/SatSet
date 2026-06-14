"use client"

import { Suspense, useState, useEffect } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { ChevronLeft, Trash2, Plus, Tag, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useCartStore, useAuthStore } from "@/store"
import type { OrderType } from "@/store"

const mockUsers = [
  { id: "1", name: "Alvin", phone: "+6281099287382", address: "18th Floor UCtower", initial: "VCD", isDefault: true },
  { id: "2", name: "Meivan", phone: "+6281099287382", address: "17th Floor UCtower", initial: "ARS", isDefault: false },
]

const deliveryOptions = [
  { id: "PRIORITY", name: "Priority", desc: "Delivered to you directly", price: 12000 },
  { id: "STANDARD", name: "Standard", desc: "", price: 6000 },
]

const zoneOptions = [
  { id: "A", name: "Zona A", desc: "UC Tower / Main Building", price: 5000 },
  { id: "B", name: "Zona B", desc: "UC Walk / Denver Food", price: 8000 },
  { id: "C", name: "Zona C", desc: "Kozko / Hokky", price: 12000 },
]

const validTypes: OrderType[] = ["FOOD", "PRINT", "PACKAGE", "CUSTOM"]

const typeConfig: Record<OrderType, { icon: string; label: string }> = {
  FOOD: { icon: "🍔", label: "Food & Beverages" },
  PRINT: { icon: "🖨️", label: "Print" },
  PACKAGE: { icon: "📦", label: "Package" },
  CUSTOM: { icon: "✏️", label: "Custom Order" },
}

function CartContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const typeFromUrl = searchParams.get("type") as OrderType | null
  const { user } = useAuthStore()

  // Global cart store
  const {
    items,
    subtotal,
    totalItems,
    orderType: storeOrderType,
    merchantName,
    couponCode,
    couponDiscount,
    setOrderType,
    updateQuantity,
    removeItem,
    applyCoupon,
    removeCoupon,
    clearCart,
  } = useCartStore()

  // Init order type from URL or store
  const [localOrderType, setLocalOrderType] = useState<OrderType>(
    typeFromUrl && validTypes.includes(typeFromUrl)
      ? typeFromUrl
      : storeOrderType || "FOOD"
  )

  const [selectedUserId, setSelectedUserId] = useState<string>("1")
  const [deliverySpeed, setDeliverySpeed] = useState<string>("PRIORITY")
  const [selectedZone, setSelectedZone] = useState<string>("A")
  const [specificPlace, setSpecificPlace] = useState<string>("")
  const [paymentMethod, setPaymentMethod] = useState<"CASH" | "ONLINE">("CASH")
  const [isPlacing, setIsPlacing] = useState(false)
  const [orderPlaced, setOrderPlaced] = useState(false)

  // Clear cart only when transitioning away from the page after successful order placement
  useEffect(() => {
    return () => {
      if (orderPlaced) {
        clearCart()
      }
    }
  }, [orderPlaced, clearCart])

  // Custom-only fields
  const [customDescription, setCustomDescription] = useState("")
  const [customWeight, setCustomWeight] = useState("")
  const [customEstimatePrice, setCustomEstimatePrice] = useState("")

  // Coupon fields
  const [couponInput, setCouponInput] = useState("")
  const [couponMessage, setCouponMessage] = useState("")
  const [couponError, setCouponError] = useState(false)

  const currentConfig = typeConfig[localOrderType]

  const itemSubtotal =
    localOrderType === "CUSTOM"
      ? parseFloat(customEstimatePrice) || 0
      : subtotal

  const deliveryFee =
    deliveryOptions.find((d) => d.id === deliverySpeed)?.price || 0
  const zoneFee = zoneOptions.find((z) => z.id === selectedZone)?.price || 0
  const discount = couponDiscount
  const total = Math.max(0, itemSubtotal + deliveryFee + zoneFee - discount)

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(amount)
  }

  const handleApplyCoupon = () => {
    if (!couponInput.trim()) return
    const result = applyCoupon(couponInput)
    setCouponMessage(result.message)
    setCouponError(!result.success)
    if (result.success) setCouponInput("")
  }

  return (
    <div className="min-h-screen bg-[#F5F5F5] pb-52 font-sans selection:bg-[#FF6B00]/20">
      {/* ============ HEADER ============ */}
      <div className="bg-white text-[#FF6B00] sticky top-0 z-50 border-b border-[#E5E5E5] shadow-sm">
        <div className="flex items-center px-4 py-4 max-w-5xl mx-auto">
          <Link
            href="/"
            className="mr-3 hover:bg-[#FF6B00]/10 p-1 rounded-full transition-colors"
          >
            <ChevronLeft className="w-6 h-6" />
          </Link>
          <h1 className="text-xl font-bold flex items-center gap-2">
            <span className="text-2xl">{currentConfig.icon}</span>{" "}
            {currentConfig.label}
          </h1>
        </div>
      </div>



      {/* ============ MAIN CONTENT AREA ============ */}
      <div className="relative">
        {/* Side decorations */}
        <div
          className="hidden lg:block fixed left-0 top-0 bottom-0 w-[calc((100vw-64rem)/2)] pointer-events-none select-none z-10"
          aria-hidden="true"
        >
          <div className="absolute -left-16 top-[30%] w-44 h-44 rounded-full border-[3px] border-[#FF6B00]/15" />
          <div className="absolute left-12 top-[25%] w-5 h-5 rounded-full bg-[#FF6B00]/15" />
          <div className="absolute -left-8 top-[65%] w-24 h-24 rounded-full bg-[#FF6B00]/5" />
        </div>
        <div
          className="hidden lg:block fixed right-0 top-0 bottom-0 w-[calc((100vw-64rem)/2)] pointer-events-none select-none z-10"
          aria-hidden="true"
        >
          <div className="absolute -right-10 top-[18%] w-36 h-36 rounded-full border-[3px] border-[#FF6B00]/12" />
          <div className="absolute right-16 top-[28%] w-8 h-8 rounded-full bg-[#FF6B00]/10" />
          <div className="absolute -right-6 top-[70%] w-20 h-20 rounded-full bg-[#FF6B00]/5" />
        </div>

        {/* ============ CONSTRAINED CONTENT ============ */}
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 relative z-20 space-y-7">


          {/* ===== ORDER DETAILS ===== */}
          <section>
            {localOrderType === "CUSTOM" ? (
              <div className="space-y-5">
                <div>
                  <h2 className="text-[17px] font-bold text-[#1A1A1A] mb-3">
                    Describe the Item
                  </h2>
                  <div className="bg-white rounded-2xl border-[1.5px] border-gray-300 p-4 shadow-sm focus-within:border-[#FF6B00] transition-colors">
                    <textarea
                      value={customDescription}
                      onChange={(e) => setCustomDescription(e.target.value)}
                      placeholder={
                        "What is the object?\nWhere is it?\nAny special instructions?"
                      }
                      className="w-full h-24 resize-none border-0 focus:ring-0 outline-none focus-visible:ring-0 focus-visible:outline-none focus:outline-none focus-visible:shadow-none focus:shadow-none shadow-none text-sm text-[#1A1A1A] placeholder:text-gray-400 placeholder:font-medium bg-transparent p-0"
                    />
                    <div className="mt-2 text-xs text-gray-400 font-medium">
                      (Help the Hustler understand your request better)
                    </div>
                  </div>
                </div>
                <div>
                  <h2 className="text-[17px] font-bold text-[#1A1A1A] mb-3">
                    Weight
                  </h2>
                  <div className="relative">
                    <input
                      type="number"
                      step="0.1"
                      min="0"
                      placeholder="0"
                      value={customWeight}
                      onChange={(e) => setCustomWeight(e.target.value)}
                      className="w-full rounded-xl border-[1.5px] border-gray-300 h-12 pl-4 pr-14 outline-none text-sm text-[#1A1A1A] focus:ring-2 focus:ring-[#FF6B00] focus:border-[#FF6B00] transition-all bg-white"
                    />
                    <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-bold text-gray-400">
                      Kg
                    </span>
                  </div>
                </div>
                <div>
                  <h2 className="text-[17px] font-bold text-[#1A1A1A] mb-3">
                    Estimate Price
                  </h2>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm font-bold text-gray-400">
                      Rp
                    </span>
                    <input
                      type="number"
                      step="1000"
                      min="0"
                      placeholder="0"
                      value={customEstimatePrice}
                      onChange={(e) => setCustomEstimatePrice(e.target.value)}
                      className="w-full rounded-xl border-[1.5px] border-gray-300 h-12 pl-12 pr-4 outline-none text-sm text-[#1A1A1A] focus:ring-2 focus:ring-[#FF6B00] focus:border-[#FF6B00] transition-all bg-white"
                    />
                  </div>
                </div>
              </div>
            ) : (
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h2 className="text-[17px] font-bold text-[#1A1A1A]">
                    Cart Items
                  </h2>
                  {merchantName && (
                    <span className="text-xs font-semibold text-[#FF6B00] bg-[#FF6B00]/10 px-3 py-1 rounded-full">
                      {merchantName}
                    </span>
                  )}
                </div>
                <div className="space-y-3">
                  {items.map((cartItem) => (
                    <div
                      key={cartItem.menuItem.id}
                      className="bg-white p-3 rounded-2xl border-[1.5px] border-gray-100 flex gap-4 shadow-sm"
                    >
                      <div className="w-16 h-16 rounded-xl bg-gray-100 flex-shrink-0 overflow-hidden relative">
                        {cartItem.menuItem.image && (
                          <Image
                            src={cartItem.menuItem.image}
                            alt={cartItem.menuItem.name}
                            fill
                            className="object-cover"
                          />
                        )}
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between items-start">
                          <h3 className="font-bold text-sm text-[#1A1A1A] leading-tight">
                            {cartItem.menuItem.name}
                          </h3>
                          <button
                            onClick={() =>
                              removeItem(cartItem.menuItem.id)
                            }
                            className="text-red-500 hover:bg-red-50 p-1 rounded-lg transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <p className="text-[#FF6B00] font-black text-sm mt-1">
                          {formatCurrency(cartItem.menuItem.price)}
                        </p>
                        <div className="flex justify-between items-center mt-2">
                          <div className="flex items-center gap-3">
                            <button
                              onClick={() =>
                                updateQuantity(
                                  cartItem.menuItem.id,
                                  cartItem.quantity - 1
                                )
                              }
                              className="w-7 h-7 rounded-full bg-gray-100 flex justify-center items-center font-bold text-gray-600 hover:bg-gray-200 transition-colors"
                            >
                              -
                            </button>
                            <span className="text-sm font-bold w-4 text-center">
                              {cartItem.quantity}
                            </span>
                            <button
                              onClick={() =>
                                updateQuantity(
                                  cartItem.menuItem.id,
                                  cartItem.quantity + 1
                                )
                              }
                              className="w-7 h-7 rounded-full bg-[#FF6B00]/10 text-[#FF6B00] flex justify-center items-center font-bold hover:bg-[#FF6B00]/20 transition-colors"
                            >
                              +
                            </button>
                          </div>
                          <span className="text-sm font-bold text-[#1A1A1A]">
                            {formatCurrency(
                              cartItem.menuItem.price * cartItem.quantity
                            )}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                  {items.length === 0 && (
                    <div className="bg-white rounded-2xl p-8 text-center border-[1.5px] border-dashed border-gray-300">
                      <span className="text-4xl mb-3 block">
                        {currentConfig.icon}
                      </span>
                      <p className="text-sm font-bold text-gray-500">
                        Cart is empty
                      </p>
                      <p className="text-xs text-gray-400 mt-1">
                        Add items from a merchant to get started
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </section>

          {/* ===== COUPON ===== */}
          <section>
            <h2 className="text-[17px] font-bold text-[#1A1A1A] mb-3 flex items-center gap-1.5">
              <Tag className="w-5 h-5 text-[#FF6B00]" /> Coupon
            </h2>
            {couponCode ? (
              <div className="bg-green-50 border-2 border-green-200 rounded-2xl p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center">
                    <Tag className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-green-700">
                      {couponCode}
                    </p>
                    <p className="text-xs text-green-600">
                      -{formatCurrency(couponDiscount)}
                    </p>
                  </div>
                </div>
                <button
                  onClick={removeCoupon}
                  className="text-green-600 hover:bg-green-100 p-1.5 rounded-lg transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="space-y-2">
                <div className="flex gap-2">
                  <div className="flex-1 relative">
                    <input
                      type="text"
                      placeholder="Enter coupon code"
                      value={couponInput}
                      onChange={(e) => {
                        setCouponInput(e.target.value.toUpperCase())
                        setCouponMessage("")
                      }}
                      onKeyDown={(e) => e.key === "Enter" && handleApplyCoupon()}
                      className="w-full h-12 rounded-xl border-[1.5px] border-gray-300 pl-4 pr-4 outline-none text-sm font-bold text-[#1A1A1A] uppercase tracking-wider focus:ring-2 focus:ring-[#FF6B00] focus:border-[#FF6B00] transition-all bg-white placeholder:text-gray-400 placeholder:font-medium placeholder:normal-case placeholder:tracking-normal"
                    />
                  </div>
                  <button
                    onClick={handleApplyCoupon}
                    className="px-5 h-12 rounded-xl bg-[#1A1A1A] text-white font-bold text-sm hover:bg-black transition-colors active:scale-95 shrink-0"
                  >
                    Apply
                  </button>
                </div>
                {couponMessage && (
                  <p
                    className={`text-xs font-medium pl-1 ${
                      couponError ? "text-red-500" : "text-green-600"
                    }`}
                  >
                    {couponMessage}
                  </p>
                )}
                <p className="text-[11px] text-gray-400 pl-1">
                  Try: SATSET10, HEMAT5K, NEWUSER
                </p>
              </div>
            )}
          </section>

          {/* ===== DELIVERY OPTION ===== */}
          <section>
            <div className="mb-4">
              <h2 className="text-[17px] font-bold text-[#1A1A1A] flex items-center gap-1.5">
                <span className="text-[#FF6B00] text-xl">⚡</span> Delivery
                Option
              </h2>
              <p className="text-xs font-medium text-gray-500 mt-1">
                Choose your preferred speed
              </p>
            </div>
            <div className="space-y-3">
              {deliveryOptions.map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => setDeliverySpeed(opt.id)}
                  className={`w-full flex justify-between items-center p-4 rounded-2xl border-2 transition-all group ${
                    deliverySpeed === opt.id
                      ? "border-black shadow-[0_4px_0_0_#000000] active:translate-y-1 active:shadow-none"
                      : "border-gray-300 bg-white shadow-sm hover:border-gray-400"
                  }`}
                >
                  <div className="text-left">
                    <h3 className="font-extrabold text-lg text-[#1A1A1A] leading-none mb-1.5 group-hover:text-black">
                      {opt.name}
                    </h3>
                    {opt.desc && (
                      <p className="text-[10px] text-gray-500 font-bold">
                        {opt.desc}
                      </p>
                    )}
                  </div>
                  <div className="text-[17px] font-medium text-[#1A1A1A]">
                    {formatCurrency(opt.price)
                      .replace("Rp", "")
                      .trim()}
                  </div>
                </button>
              ))}
            </div>
          </section>

          {/* ===== ZONE OPTION ===== */}
          <section>
            <div className="mb-4 flex items-center gap-2">
              <div className="flex -space-x-1.5 items-center bg-white rounded-full p-0.5 border border-gray-200">
                <div className="w-5 h-5 rounded-full bg-green-100 text-green-600 flex items-center justify-center text-[9px] font-bold z-10 border-2 border-white">
                  A
                </div>
                <div className="w-5 h-5 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-[9px] font-bold z-20 border-2 border-white">
                  B
                </div>
                <div className="w-5 h-5 rounded-full bg-red-100 text-red-600 flex items-center justify-center text-[9px] font-bold z-30 border-2 border-white">
                  C
                </div>
              </div>
              <h2 className="text-[17px] font-bold text-[#1A1A1A]">
                Zone Option
              </h2>
            </div>

            <div className="bg-[#FF914D] rounded-3xl p-4 shadow-md space-y-3 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-20 rounded-full -mr-16 -mt-16 blur-2xl pointer-events-none" />

              {zoneOptions.map((zone) => {
                const isSelected = selectedZone === zone.id
                const zoneColor =
                  zone.id === "A"
                    ? "text-green-500"
                    : zone.id === "B"
                    ? "text-blue-500"
                    : "text-red-500"
                return (
                  <button
                    key={zone.id}
                    onClick={() => setSelectedZone(zone.id)}
                    className="w-full relative group outline-none"
                  >
                    <div
                      className={`w-full flex justify-between items-center p-3 rounded-2xl transition-all ${
                        isSelected
                          ? "bg-white border-[3px] border-black shadow-sm"
                          : "bg-white/95 border-[3px] border-transparent hover:bg-white"
                      }`}
                    >
                      <div className="flex items-center gap-1.5">
                        <span className="font-extrabold text-[#1A1A1A] text-xl">
                          Zona
                        </span>
                        <span className={`font-black text-xl ${zoneColor}`}>
                          {zone.id}
                        </span>
                      </div>
                      <div className="text-[13px] text-gray-500 font-bold pr-7 text-right flex-1 min-w-0">
                        {zone.desc}
                      </div>
                    </div>
                    {isSelected && (
                      <div className="absolute right-4 top-1/2 -translate-y-1/2">
                        <div className="w-4 h-4 rounded-full border-[5px] border-black bg-white" />
                      </div>
                    )}
                    <div className="absolute -bottom-2.5 right-6 bg-black text-white text-[11px] font-black px-3 py-1 rounded-full shadow-md z-10 border border-gray-800 tracking-wide">
                      +{formatCurrency(zone.price).replace("Rp", "").trim()} Fee
                    </div>
                  </button>
                )
              })}

              <div className="mt-4 pt-4">
                <label className="font-extrabold text-white text-sm mb-2 block">
                  Specify the place
                </label>
                <div className="bg-white rounded-2xl px-4 py-3.5 border-2 border-transparent shadow-sm focus-within:border-black transition-colors">
                  <input
                    type="text"
                    placeholder="ex. Lantai 6 R621"
                    value={specificPlace}
                    onChange={(e) => setSpecificPlace(e.target.value)}
                    className="w-full border-0 focus:ring-0 outline-none focus-visible:ring-0 focus-visible:outline-none focus:outline-none focus-visible:shadow-none focus:shadow-none shadow-none text-sm font-bold bg-transparent text-[#1A1A1A] placeholder:text-gray-400 placeholder:font-medium p-0"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* ===== PAYMENT ===== */}
          <section className="pb-2">
            <h2 className="text-[17px] font-bold text-[#1A1A1A] mb-4">
              Payment
            </h2>
            <div className="flex gap-6 pl-1">
              <button
                onClick={() => setPaymentMethod("CASH")}
                className="flex items-center gap-3 text-lg font-bold group outline-none"
              >
                <div
                  className={`w-5 h-5 rounded-full border-[3px] flex items-center justify-center transition-colors ${
                    paymentMethod === "CASH"
                      ? "border-[#FF6B00]"
                      : "border-gray-300 group-hover:border-gray-400"
                  }`}
                >
                  {paymentMethod === "CASH" && (
                    <div className="w-2.5 h-2.5 rounded-full bg-[#FF6B00]" />
                  )}
                </div>
                <span className="flex items-center gap-2.5 text-[#1A1A1A]">
                  <span className="text-green-500 bg-green-100 p-1.5 rounded-lg text-xl leading-none">
                    💵
                  </span>{" "}
                  Cash
                </span>
              </button>

              <button
                onClick={() => setPaymentMethod("ONLINE")}
                className="flex items-center gap-3 text-lg font-bold group outline-none ml-2"
              >
                <div
                  className={`w-5 h-5 rounded-full border-[3px] flex items-center justify-center transition-colors ${
                    paymentMethod === "ONLINE"
                      ? "border-[#FF6B00]"
                      : "border-gray-300 group-hover:border-gray-400"
                  }`}
                >
                  {paymentMethod === "ONLINE" && (
                    <div className="w-2.5 h-2.5 rounded-full bg-[#FF6B00]" />
                  )}
                </div>
                <span className="flex items-center gap-2.5 text-[#1A1A1A]">
                  <span className="text-blue-500 bg-blue-100 p-1.5 rounded-lg text-xl leading-none">
                    💳
                  </span>{" "}
                  Online
                </span>
              </button>
            </div>
          </section>

          {/* ===== PAYMENT BREAKDOWN ===== */}
          <section>
            <h2 className="text-[17px] font-bold text-[#1A1A1A] mb-3">
              Payment Details
            </h2>
            <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-[#6B7280]">
                  {localOrderType === "CUSTOM"
                    ? "Estimate Price"
                    : `Subtotal (${totalItems} item${totalItems !== 1 ? "s" : ""})`}
                </span>
                <span className="text-sm font-semibold text-[#1A1A1A]">
                  {formatCurrency(itemSubtotal)}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-[#6B7280]">
                  Delivery Fee (
                  {deliveryOptions.find((d) => d.id === deliverySpeed)?.name})
                </span>
                <span className="text-sm font-semibold text-[#1A1A1A]">
                  {formatCurrency(deliveryFee)}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-[#6B7280]">
                  Zone Fee (Zona {selectedZone})
                </span>
                <span className="text-sm font-semibold text-[#1A1A1A]">
                  {formatCurrency(zoneFee)}
                </span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between items-center">
                  <span className="text-sm text-green-600 font-medium">
                    Coupon ({couponCode})
                  </span>
                  <span className="text-sm font-semibold text-green-600">
                    -{formatCurrency(discount)}
                  </span>
                </div>
              )}
              <div className="border-t border-dashed border-gray-200 pt-3 mt-1">
                <div className="flex justify-between items-center">
                  <span className="text-base font-bold text-[#1A1A1A]">
                    Total
                  </span>
                  <span className="text-lg font-black text-[#FF6B00]">
                    {formatCurrency(total)}
                  </span>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>

      {/* ============ BOTTOM BAR ============ */}
      <div className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-[#E5E5E5] shadow-[0_-4px_20px_-4px_rgba(0,0,0,0.08)] pointer-events-auto">
        <div className="max-w-5xl mx-auto px-6 py-4">
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <span className="text-[11px] text-gray-500 font-extrabold uppercase tracking-wider">
                Total Payment
              </span>
              <span className="text-2xl font-black text-[#FF6B00] leading-none">
                {formatCurrency(total)}
              </span>
            </div>
            <Button
              className="w-full bg-[#FF6B00] text-white hover:bg-[#E55A00] h-14 rounded-2xl text-lg font-extrabold shadow-lg shadow-[#FF6B00]/20 transition-all active:scale-[0.98] disabled:opacity-60"
              disabled={isPlacing}
              onClick={async () => {
                if (isPlacing) return

                // Must be logged in
                if (!user?.id) {
                  router.push("/login")
                  return
                }

                // For non-CUSTOM orders, cart must not be empty
                if (localOrderType !== "CUSTOM" && items.length === 0) {
                  alert("Tambahkan item ke keranjang terlebih dahulu.")
                  return
                }

                setIsPlacing(true)
                const currentUserId = user.id
                
                // Map items to API schema format
                const orderItems = localOrderType === "CUSTOM"
                  ? [{ menuItemId: "menu-1", quantity: 1, price: parseFloat(customEstimatePrice) || 0 }]
                  : items.map((ci) => ({ menuItemId: ci.menuItem.id, quantity: ci.quantity, price: ci.menuItem.price }))

                // Post to database and use the DB-returned order ID
                try {
                  const res = await fetch("/api/orders", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                      customerId: currentUserId,
                      merchantId: items.length > 0 ? items[0].menuItem.merchantId : null,
                      items: orderItems,
                      subtotal: itemSubtotal,
                      deliveryFee,
                      total,
                      deliveryZone: selectedZone,
                      deliveryPlace: specificPlace,
                      paymentMethod,
                      notes: localOrderType === "CUSTOM" ? customDescription : "",
                    })
                  })
                  const json = await res.json()
                  if (json.success && json.data?.id) {
                    setOrderPlaced(true)
                    router.push(`/tracking/${json.data.id}`)
                  } else {
                    console.error("Order creation failed:", json.message)
                    alert(`Gagal membuat pesanan: ${json.message || "Terjadi kesalahan"}`)
                    setIsPlacing(false)
                  }
                } catch (dbErr) {
                  console.error("Failed to persist order in PostgreSQL:", dbErr)
                  alert("Gagal terhubung ke server. Coba lagi.")
                  setIsPlacing(false)
                }
              }}
            >
              {isPlacing ? "Placing Order..." : "Place Order"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function CartPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#F5F5F5] flex items-center justify-center">
          <div className="w-10 h-10 border-4 border-[#FF6B00] border-t-transparent rounded-full animate-spin" />
        </div>
      }
    >
      <CartContent />
    </Suspense>
  )
}
