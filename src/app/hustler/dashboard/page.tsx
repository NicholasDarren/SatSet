"use client"

"use client"

import { useState } from "react"
import Link from "next/link"
import { MapPin, Package, DollarSign, Star, Navigation, Clock, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar } from "@/components/ui/avatar"
import { useAuthStore } from "@/store"

// Mock data
const todayStats = {
  ordersDelivered: 12,
  totalEarnings: 285000,
  distanceTraveled: 45.6,
  rating: 4.8,
}

const currentOrder = {
  id: "ORD-001",
  customerName: "Budi Santoso",
  customerPhone: "081234567890",
  pickupAddress: "Warung Nusantara, Jl. Merdeka No. 123",
  pickupMerchant: "Warung Nusantara",
  deliveryAddress: "Jl. Sudirman RT 05/RW 03, Jakarta",
  items: ["Nasi Goreng x1", "Es Teh x2"],
  earnings: 15000,
  distance: 2.5,
  estimatedTime: 15,
}

const availableOrders = [
  {
    id: "ORD-002",
    pickupAddress: "Kopi Kita, Jl. Asia Afrika",
    deliveryAddress: "Jl. Gatot Subroto, Jakarta",
    distance: 3.2,
    estimatedTime: 20,
    earnings: 18000,
    customerName: "Siti Rahayu",
  },
  {
    id: "ORD-003",
    pickupAddress: "Bakso Mantap, Jl. Ahmad Yani",
    deliveryAddress: "Jl. Thamrin, Jakarta",
    distance: 4.1,
    estimatedTime: 25,
    earnings: 22000,
    customerName: "Ahmad Rizki",
  },
  {
    id: "ORD-004",
    pickupAddress: "Toko Serba Ada, Jl. Diponegoro",
    deliveryAddress: "Jl. HR Rasuna Said, Jakarta",
    distance: 2.8,
    estimatedTime: 18,
    earnings: 16000,
    customerName: "Dewi Lestari",
  },
]

export default function HustlerDashboardPage() {
  const { isOnline, setIsOnline } = useAuthStore()

  return (
    <div className="min-h-screen bg-[#121212] text-white pb-20">
      {/* Header */}
      <header className="bg-[#1E1E1E] px-4 py-4 sticky top-0 z-50">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Avatar size="lg" fallback="HS" />
            <div>
              <h1 className="font-semibold text-lg">Halo, Hustler!</h1>
              <p className="text-sm text-[#9E9E9E]">Selamat bekerja</p>
            </div>
          </div>
          <Link href="/hustler/profile">
            <Button variant="ghost" size="icon" className="text-white">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </Button>
          </Link>
        </div>
      </header>

      {/* Status Toggle */}
      <section className="px-4 py-6">
        <div className="bg-[#1E1E1E] rounded-2xl p-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className={`w-12 h-12 rounded-full flex items-center justify-center ${isOnline ? "bg-[#00D9A5]" : "bg-[#E5E5E5]"}`}>
              <div className={`w-4 h-4 rounded-full ${isOnline ? "bg-white" : "bg-[#6B7280]"}`} />
            </div>
            <div>
              <p className="text-sm text-[#9E9E9E]">Status Anda</p>
              <p className={`text-xl font-bold ${isOnline ? "text-[#00D9A5]" : "text-[#6B7280]"}`}>
                {isOnline ? "ONLINE" : "OFFLINE"}
              </p>
            </div>
          </div>
          <button
            onClick={() => setIsOnline(!isOnline)}
            className={`relative w-20 h-11 rounded-full transition-colors ${
              isOnline ? "bg-[#00D9A5]" : "bg-[#3A3A3A]"
            }`}
          >
            <span
              className={`absolute top-1 w-9 h-9 bg-white rounded-full shadow-lg transition-transform ${
                isOnline ? "left-[44px]" : "left-1"
              }`}
            />
          </button>
        </div>
      </section>

      {/* Today's Stats */}
      <section className="px-4 pb-6">
        <h2 className="text-lg font-semibold mb-4">Statistik Hari Ini</h2>
        <div className="grid grid-cols-2 gap-3">
          <Card className="bg-[#1E1E1E] border-[#2D2D2D]">
            <CardContent className="p-4 text-center">
              <Package className="w-8 h-8 mx-auto mb-2 text-[#FF6B00]" />
              <p className="text-3xl font-bold text-white">{todayStats.ordersDelivered}</p>
              <p className="text-sm text-[#9E9E9E]">Pesanan Diantar</p>
            </CardContent>
          </Card>
          <Card className="bg-[#1E1E1E] border-[#2D2D2D]">
            <CardContent className="p-4 text-center">
              <DollarSign className="w-8 h-8 mx-auto mb-2 text-[#00D9A5]" />
              <p className="text-3xl font-bold text-white">Rp {(todayStats.totalEarnings / 1000).toFixed(0)}k</p>
              <p className="text-sm text-[#9E9E9E]">Total Earnings</p>
            </CardContent>
          </Card>
          <Card className="bg-[#1E1E1E] border-[#2D2D2D]">
            <CardContent className="p-4 text-center">
              <Navigation className="w-8 h-8 mx-auto mb-2 text-[#FFB800]" />
              <p className="text-3xl font-bold text-white">{todayStats.distanceTraveled} km</p>
              <p className="text-sm text-[#9E9E9E]">Jarak Tempuh</p>
            </CardContent>
          </Card>
          <Card className="bg-[#1E1E1E] border-[#2D2D2D]">
            <CardContent className="p-4 text-center">
              <Star className="w-8 h-8 mx-auto mb-2 text-[#FFB800] fill-[#FFB800]" />
              <p className="text-3xl font-bold text-white">{todayStats.rating}</p>
              <p className="text-sm text-[#9E9E9E]">Rating</p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Current Order */}
      {currentOrder && (
        <section className="px-4 pb-6">
          <h2 className="text-lg font-semibold mb-4">Pesanan Aktif</h2>
          <Card className="bg-[#1E1E1E] border-[#2D2D2D]">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-white text-base">{currentOrder.id}</CardTitle>
                <Badge variant="warning">Sedang Diantar</Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#FF6B00] mt-0.5" />
                <div className="flex-1">
                  <p className="text-sm text-[#9E9E9E]">Penjemputan</p>
                  <p className="text-white font-medium">{currentOrder.pickupMerchant}</p>
                  <p className="text-sm text-[#B0B0B0]">{currentOrder.pickupAddress}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#00D9A5] mt-0.5" />
                <div className="flex-1">
                  <p className="text-sm text-[#9E9E9E]">Pengiriman</p>
                  <p className="text-white font-medium">{currentOrder.customerName}</p>
                  <p className="text-sm text-[#B0B0B0]">{currentOrder.deliveryAddress}</p>
                </div>
              </div>
              <div className="flex items-center gap-4 text-sm">
                <div className="flex items-center gap-1 text-[#9E9E9E]">
                  <Navigation className="w-4 h-4" />
                  <span>{currentOrder.distance} km</span>
                </div>
                <div className="flex items-center gap-1 text-[#9E9E9E]">
                  <Clock className="w-4 h-4" />
                  <span>{currentOrder.estimatedTime} min</span>
                </div>
                <div className="flex items-center gap-1 text-[#00D9A5] font-medium">
                  <DollarSign className="w-4 h-4" />
                  <span>Rp {currentOrder.earnings.toLocaleString("id-ID")}</span>
                </div>
              </div>
              <div className="flex gap-3 pt-2">
                <Button variant="primary-orange" className="flex-1">
                  <Phone className="w-4 h-4 mr-2" />
                  Hubungi
                </Button>
                <Link href={`/hustler/orders/${currentOrder.id}`} className="flex-1">
                  <Button variant="secondary" className="w-full">
                    Detail
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </section>
      )}

      {/* Available Orders */}
      <section className="px-4 pb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold">Pesanan Tersedia</h2>
          <Badge variant="muted">{availableOrders.length} pesanan</Badge>
        </div>
        <div className="space-y-3">
          {availableOrders.map((order) => (
            <Card key={order.id} className="bg-[#1E1E1E] border-[#2D2D2D]">
              <CardContent className="p-4">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="font-semibold text-white">{order.id}</p>
                    <p className="text-sm text-[#9E9E9E]">{order.customerName}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[#00D9A5] font-bold">Rp {order.earnings.toLocaleString("id-ID")}</p>
                    <p className="text-xs text-[#9E9E9E]">Earnings</p>
                  </div>
                </div>
                <div className="space-y-2 mb-4">
                  <div className="flex items-start gap-2">
                    <div className="w-2 h-2 rounded-full bg-[#FF6B00] mt-1.5" />
                    <p className="text-sm text-[#B0B0B0]">{order.pickupAddress}</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <div className="w-2 h-2 rounded-full bg-[#00D9A5] mt-1.5" />
                    <p className="text-sm text-[#B0B0B0]">{order.deliveryAddress}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-4 text-sm text-[#9E9E9E]">
                    <span className="flex items-center gap-1">
                      <Navigation className="w-4 h-4" />
                      {order.distance} km
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {order.estimatedTime} min
                    </span>
                  </div>
                </div>
                <Button variant="primary-orange" className="w-full">
                  Terima Pesanan
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="px-4 pb-6">
        <div className="bg-[#2D2D2D] rounded-2xl h-48 flex items-center justify-center">
          <div className="text-center">
            <MapPin className="w-12 h-12 mx-auto mb-2 text-[#6B7280]" />
            <p className="text-[#6B7280]">Map View</p>
            <p className="text-sm text-[#6B7280]">Lokasi pesanan akan muncul di sini</p>
          </div>
        </div>
      </section>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-[#1E1E1E] border-t border-[#2D2D2D] px-6 py-3 z-50">
        <div className="flex items-center justify-around">
          <Link href="/hustler/dashboard" className="flex flex-col items-center gap-1 text-[#FF6B00]">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />
            </svg>
            <span className="text-xs font-medium">Dashboard</span>
          </Link>
          <Link href="/hustler/orders" className="flex flex-col items-center gap-1 text-[#6B7280]">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 14c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3zm3-10H5V5h10v2z" />
            </svg>
            <span className="text-xs">Pesanan</span>
          </Link>
          <Link href="/hustler/profile" className="flex flex-col items-center gap-1 text-[#6B7280]">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
            </svg>
            <span className="text-xs">Profil</span>
          </Link>
        </div>
      </nav>
    </div>
  )
}