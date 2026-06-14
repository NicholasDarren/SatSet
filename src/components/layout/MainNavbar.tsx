"use client"

import Link from "next/link"
import { useState, useEffect } from "react"
import { useAuthStore } from "@/store"

interface MainNavbarProps {
  activeTab: "home" | "merchants" | "search" | "orders" | "profile" | "pendapatan" | "pesan"
}

export function MainNavbar({ activeTab }: MainNavbarProps) {
  const { user, isHustlerMode } = useAuthStore()
  const isHustler = isHustlerMode && user?.role.toLowerCase() === "hustler"

  const [activeOrder, setActiveOrder] = useState<any>(null)

  useEffect(() => {
    if (!user?.id) return

    const fetchActiveOrder = async () => {
      try {
        const url = isHustler
          ? `/api/orders?hustlerId=${user.id}&status=ACTIVE`
          : `/api/orders?userId=${user.id}&status=ACTIVE`
        const res = await fetch(url)
        const json = await res.json()
        if (json.success && json.data?.orders?.length > 0) {
          setActiveOrder(json.data.orders[0])
        } else {
          setActiveOrder(null)
        }
      } catch {
        setActiveOrder(null)
      }
    }

    fetchActiveOrder()
  }, [user?.id, isHustler])

  if (isHustler) {
    return (
      <>
        {/* Hustler Active Order Banner */}
        {activeOrder && (
          <>
            {/* Mobile Banner */}
            <div className="md:hidden fixed bottom-[60px] left-0 right-0 px-4 py-2.5 z-40 bg-gradient-to-r from-[#FF6B00] to-[#FF914D] border-t border-[#FF6B00]/10 text-white shadow-lg animate-in slide-in-from-bottom duration-300">
              <div className="max-w-5xl mx-auto flex items-center justify-between">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="text-xl animate-bounce">📦</span>
                  <div className="min-w-0">
                    <p className="text-[10px] uppercase font-bold tracking-wider opacity-90">Tugas Aktif Berlangsung</p>
                    <p className="text-xs font-bold truncate">{activeOrder?.merchant?.name || "Custom Order"}</p>
                  </div>
                </div>
                <Link href={`/hustler/orders/${activeOrder.id}`} className="bg-white text-[#FF6B00] text-[11px] font-black px-3 py-1.5 rounded-xl hover:bg-orange-50 active:scale-95 transition-all shadow-sm flex items-center gap-1">
                  Detail <span>→</span>
                </Link>
              </div>
            </div>

            {/* Desktop Banner */}
            <div className="hidden md:block fixed bottom-[88px] left-1/2 -translate-x-1/2 w-full max-w-5xl px-4 sm:px-6 z-40 animate-in slide-in-from-bottom duration-300">
              <div className="bg-gradient-to-r from-[#FF6B00] to-[#FF914D] text-white rounded-[16px] shadow-[0_8px_30px_rgb(0,0,0,0.12)] p-3 px-5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-2xl animate-bounce">📦</span>
                  <div>
                    <p className="text-xs uppercase font-extrabold tracking-wider opacity-95">Tugas Aktif Berlangsung</p>
                    <p className="text-sm font-black">{activeOrder?.merchant?.name || "Custom Order"} • Status: {activeOrder.status}</p>
                  </div>
                </div>
                <Link href={`/hustler/orders/${activeOrder.id}`} className="bg-white text-[#FF6B00] text-xs font-black px-4 py-2 rounded-xl hover:bg-orange-50 active:scale-95 transition-all shadow-sm">
                  Lacak Tugas →
                </Link>
              </div>
            </div>
          </>
        )}

        {/* Mobile: simple full-width nav bar */}
        <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-[#E0E0E0] px-4 py-2 z-50 shadow-lg">
          <div className="flex items-center justify-around flex-row">
            {/* Home */}
            <Link
              href={activeOrder ? `/hustler/orders/${activeOrder.id}` : "/hustler/home"}
              className={`flex flex-col items-center gap-0.5 min-w-[60px] ${
                activeTab === "home" ? "text-[#FF6B00]" : "text-[#9E9E9E]"
              }`}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                <polyline points="9 22 9 12 15 12 15 22" />
              </svg>
              <span className="text-[10px] font-semibold">Home</span>
            </Link>

            {/* Orders */}
            <Link
              href="/hustler/orders"
              className={`flex flex-col items-center gap-0.5 min-w-[60px] ${
                activeTab === "orders" ? "text-[#FF6B00]" : "text-[#9E9E9E]"
              }`}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2" />
                <rect x="9" y="3" width="6" height="4" rx="2" ry="2" />
                <path d="M9 14h6" />
                <path d="M9 18h6" />
                <path d="M9 10h6" />
              </svg>
              <span className="text-[10px] font-semibold">Orders</span>
            </Link>

            {/* Pendapatan (Earnings) */}
            <Link
              href="/hustler/earnings"
              className={`flex flex-col items-center gap-0.5 min-w-[60px] ${
                activeTab === "pendapatan" ? "text-[#FF6B00]" : "text-[#9E9E9E]"
              }`}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
                <line x1="12" y1="1" x2="12" y2="23" />
                <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
              </svg>
              <span className="text-[10px] font-semibold">Earnings</span>
            </Link>

            {/* Pesan (Chat/Messages) */}
            <Link
              href="/chat"
              className={`flex flex-col items-center gap-0.5 min-w-[60px] ${
                activeTab === "pesan" ? "text-[#FF6B00]" : "text-[#9E9E9E]"
              }`}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
              </svg>
              <span className="text-[10px] font-semibold">Messages</span>
            </Link>

            {/* Profile */}
            <Link
              href="/hustler/profile"
              className={`flex flex-col items-center gap-0.5 min-w-[60px] ${
                activeTab === "profile" ? "text-[#FF6B00]" : "text-[#9E9E9E]"
              }`}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
              <span className="text-[10px] font-semibold">Profile</span>
            </Link>
          </div>
        </nav>

        {/* Desktop: macOS Dock-style floating navbar */}
        <nav className="hidden md:block fixed bottom-5 left-1/2 -translate-x-1/2 w-full max-w-5xl px-4 sm:px-6 z-50">
          <div className="bg-white/70 backdrop-blur-2xl border border-white/40 rounded-[22px] shadow-[0_8px_40px_-8px_rgba(0,0,0,0.15),0_0_0_1px_rgba(0,0,0,0.04)] px-6 py-2 w-full">
            <div className="flex items-center justify-around w-full gap-2">
              {/* Home */}
              <Link
                href={activeOrder ? `/hustler/orders/${activeOrder.id}` : "/hustler/home"}
                className={`flex-1 max-w-[160px] flex flex-col items-center gap-0.5 py-2 rounded-2xl transition-all hover:scale-105 active:scale-95 ${
                  activeTab === "home"
                    ? "text-[#FF6B00] bg-[#FF6B00]/8 hover:bg-[#FF6B00]/15"
                    : "text-[#6B7280] hover:bg-gray-100 hover:text-[#1A1A1A]"
                }`}
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                  <polyline points="9 22 9 12 15 12 15 22" />
                </svg>
                <span className="text-[10px] font-semibold">Home</span>
              </Link>

              {/* Orders */}
              <Link
                href="/hustler/orders"
                className={`flex-1 max-w-[160px] flex flex-col items-center gap-0.5 py-2 rounded-2xl transition-all hover:scale-105 active:scale-95 ${
                  activeTab === "orders"
                    ? "text-[#FF6B00] bg-[#FF6B00]/8 hover:bg-[#FF6B00]/15"
                    : "text-[#6B7280] hover:bg-gray-100 hover:text-[#1A1A1A]"
                }`}
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2" />
                  <rect x="9" y="3" width="6" height="4" rx="2" ry="2" />
                  <path d="M9 14h6" />
                  <path d="M9 18h6" />
                  <path d="M9 10h6" />
                </svg>
                <span className="text-[10px] font-semibold">Orders</span>
              </Link>

              {/* Pendapatan (Earnings) */}
              <Link
                href="/hustler/earnings"
                className={`flex-1 max-w-[160px] flex flex-col items-center gap-0.5 py-2 rounded-2xl transition-all hover:scale-105 active:scale-95 ${
                  activeTab === "pendapatan"
                    ? "text-[#FF6B00] bg-[#FF6B00]/8 hover:bg-[#FF6B00]/15"
                    : "text-[#6B7280] hover:bg-gray-100 hover:text-[#1A1A1A]"
                }`}
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="12" y1="1" x2="12" y2="23" />
                  <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                </svg>
                <span className="text-[10px] font-semibold">Earnings</span>
              </Link>

              {/* Pesan (Chat/Messages) */}
              <Link
                href="/chat"
                className={`flex-1 max-w-[160px] flex flex-col items-center gap-0.5 py-2 rounded-2xl transition-all hover:scale-105 active:scale-95 ${
                  activeTab === "pesan"
                    ? "text-[#FF6B00] bg-[#FF6B00]/8 hover:bg-[#FF6B00]/15"
                    : "text-[#6B7280] hover:bg-gray-100 hover:text-[#1A1A1A]"
                }`}
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                </svg>
                <span className="text-[10px] font-semibold">Messages</span>
              </Link>

              {/* Profile */}
              <Link
                href="/hustler/profile"
                className={`flex-1 max-w-[160px] flex flex-col items-center gap-0.5 py-2 rounded-2xl transition-all hover:scale-105 active:scale-95 ${
                  activeTab === "profile"
                    ? "text-[#FF6B00] bg-[#FF6B00]/8 hover:bg-[#FF6B00]/15"
                    : "text-[#6B7280] hover:bg-gray-100 hover:text-[#1A1A1A]"
                }`}
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
                <span className="text-[10px] font-semibold">Profile</span>
              </Link>
            </div>
          </div>
        </nav>
      </>
    )
  }

  // Customer Navbar
  return (
    <>
      {/* Customer Active Order Banner */}
      {activeOrder && (
        <>
          {/* Mobile Banner */}
          <div className="md:hidden fixed bottom-[60px] left-0 right-0 px-4 py-2.5 z-40 bg-gradient-to-r from-[#FF6B00] to-[#FF914D] border-t border-[#FF6B00]/10 text-white shadow-lg animate-in slide-in-from-bottom duration-300">
            <div className="max-w-5xl mx-auto flex items-center justify-between">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="text-xl animate-bounce">🏍️</span>
                <div className="min-w-0">
                  <p className="text-[10px] uppercase font-bold tracking-wider opacity-90">Pesanan Berlangsung</p>
                  <p className="text-xs font-bold truncate">{activeOrder?.merchant?.name || "Custom Order"}</p>
                </div>
              </div>
              <Link href={`/tracking/${activeOrder.id}`} className="bg-white text-[#FF6B00] text-[11px] font-black px-3 py-1.5 rounded-xl hover:bg-orange-50 active:scale-95 transition-all shadow-sm flex items-center gap-1">
                Lacak <span>→</span>
              </Link>
            </div>
          </div>

          {/* Desktop Banner */}
          <div className="hidden md:block fixed bottom-[88px] left-1/2 -translate-x-1/2 w-full max-w-5xl px-4 sm:px-6 z-40 animate-in slide-in-from-bottom duration-300">
            <div className="bg-gradient-to-r from-[#FF6B00] to-[#FF914D] text-white rounded-[16px] shadow-[0_8px_30px_rgb(0,0,0,0.12)] p-3 px-5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-2xl animate-bounce">🏍️</span>
                <div>
                  <p className="text-xs uppercase font-extrabold tracking-wider opacity-95">Pesanan Berlangsung</p>
                  <p className="text-sm font-black">{activeOrder?.merchant?.name || "Custom Order"} • Status: {activeOrder.status}</p>
                </div>
              </div>
              <Link href={`/tracking/${activeOrder.id}`} className="bg-white text-[#FF6B00] text-xs font-black px-4 py-2 rounded-xl hover:bg-orange-50 active:scale-95 transition-all shadow-sm">
                Lacak Pesanan →
              </Link>
            </div>
          </div>
        </>
      )}

      {/* Mobile: simple full-width nav bar */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-[#E0E0E0] px-4 py-2 z-50 shadow-lg">
        <div className="flex items-center justify-around flex-row">
          {/* Home */}
          <Link
            href="/home"
            className={`flex flex-col items-center gap-0.5 ${
              activeTab === "home" ? "text-[#FF6B00]" : "text-[#9E9E9E]"
            }`}
          >
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />
            </svg>
            <span className="text-[10px] font-semibold">Home</span>
          </Link>
          
          {/* Merchant */}
          <Link
            href="/merchants"
            className={`flex flex-col items-center gap-0.5 ${
              activeTab === "merchants" ? "text-[#FF6B00]" : "text-[#9E9E9E]"
            }`}
          >
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M20 4H4v2l4 3v2L5 15v3h3v2h8v-2h3v-3l-3-4V9l4-3V4z" />
            </svg>
            <span className="text-[10px] font-semibold">Merchants</span>
          </Link>
          
          {/* Search */}
          <Link
            href="/search"
            className={`flex flex-col items-center gap-0.5 ${
              activeTab === "search" ? "text-[#FF6B00]" : "text-[#9E9E9E]"
            }`}
          >
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0016 9.5 6.5 6.5 0 109.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" />
            </svg>
            <span className="text-[10px] font-semibold">Search</span>
          </Link>
          
          {/* Orders */}
          <Link
            href="/orders"
            className={`flex flex-col items-center gap-0.5 ${
              activeTab === "orders" ? "text-[#FF6B00]" : "text-[#9E9E9E]"
            }`}
          >
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 14c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3zm3-10H5V5h10v2z" />
            </svg>
            <span className="text-[10px] font-semibold">Orders</span>
          </Link>
          
          {/* Profile */}
          <Link
            href="/profile"
            className={`flex flex-col items-center gap-0.5 ${
              activeTab === "profile" ? "text-[#FF6B00]" : "text-[#9E9E9E]"
            }`}
          >
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
            </svg>
            <span className="text-[10px] font-semibold">Profile</span>
          </Link>
        </div>
      </nav>

      {/* Desktop: macOS Dock-style floating navbar */}
      <nav className="hidden md:block fixed bottom-5 left-1/2 -translate-x-1/2 w-full max-w-5xl px-4 sm:px-6 z-50">
        <div className="bg-white/70 backdrop-blur-2xl border border-white/40 rounded-[22px] shadow-[0_8px_40px_-8px_rgba(0,0,0,0.15),0_0_0_1px_rgba(0,0,0,0.04)] px-6 py-2 w-full">
          <div className="flex items-center justify-around w-full gap-2">
            {/* Home */}
            <Link
              href="/home"
              className={`flex-1 max-w-[140px] flex flex-col items-center gap-0.5 py-2 rounded-2xl transition-all hover:scale-105 active:scale-95 ${
                activeTab === "home"
                  ? "text-[#FF6B00] bg-[#FF6B00]/8 hover:bg-[#FF6B00]/15"
                  : "text-[#6B7280] hover:bg-gray-100 hover:text-[#1A1A1A]"
              }`}
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />
              </svg>
              <span className="text-[10px] font-semibold">Home</span>
            </Link>

            {/* Merchant */}
            <Link
              href="/merchants"
              className={`flex-1 max-w-[140px] flex flex-col items-center gap-0.5 py-2 rounded-2xl transition-all hover:scale-105 active:scale-95 ${
                activeTab === "merchants"
                  ? "text-[#FF6B00] bg-[#FF6B00]/8 hover:bg-[#FF6B00]/15"
                  : "text-[#6B7280] hover:bg-gray-100 hover:text-[#1A1A1A]"
              }`}
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20 4H4v2l4 3v2L5 15v3h3v2h8v-2h3v-3l-3-4V9l4-3V4z" />
              </svg>
              <span className="text-[10px] font-semibold">Merchants</span>
            </Link>

            {/* Search */}
            <Link
              href="/search"
              className={`flex-1 max-w-[140px] flex flex-col items-center gap-0.5 py-2 rounded-2xl transition-all hover:scale-105 active:scale-95 ${
                activeTab === "search"
                  ? "text-[#FF6B00] bg-[#FF6B00]/8 hover:bg-[#FF6B00]/15"
                  : "text-[#6B7280] hover:bg-gray-100 hover:text-[#1A1A1A]"
              }`}
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0016 9.5 6.5 6.5 0 109.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" />
              </svg>
              <span className="text-[10px] font-semibold">Search</span>
            </Link>

            {/* Orders */}
            <Link
              href="/orders"
              className={`flex-1 max-w-[140px] flex flex-col items-center gap-0.5 py-2 rounded-2xl transition-all hover:scale-105 active:scale-95 ${
                activeTab === "orders"
                  ? "text-[#FF6B00] bg-[#FF6B00]/8 hover:bg-[#FF6B00]/15"
                  : "text-[#6B7280] hover:bg-gray-100 hover:text-[#1A1A1A]"
              }`}
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 14c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3zm3-10H5V5h10v2z" />
              </svg>
              <span className="text-[10px] font-semibold">Orders</span>
            </Link>

            {/* Profile */}
            <Link
              href="/profile"
              className={`flex-1 max-w-[140px] flex flex-col items-center gap-0.5 py-2 rounded-2xl transition-all hover:scale-105 active:scale-95 ${
                activeTab === "profile"
                  ? "text-[#FF6B00] bg-[#FF6B00]/8 hover:bg-[#FF6B00]/15"
                  : "text-[#6B7280] hover:bg-gray-100 hover:text-[#1A1A1A]"
              }`}
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
              </svg>
              <span className="text-[10px] font-semibold">Profile</span>
            </Link>
          </div>
        </div>
      </nav>
    </>
  )
}
