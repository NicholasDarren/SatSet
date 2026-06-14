"use client"

import { useState } from "react"
import Link from "next/link"
import { Bell, Package, CreditCard, Tag, Megaphone, Check, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { MainNavbar } from "@/components/layout"

// Types
interface Notification {
  id: string
  type: "ORDER" | "PAYMENT" | "PROMO" | "SYSTEM"
  title: string
  description: string
  time: string
  isRead: boolean
  icon: React.ReactNode
}

// Mock data
const mockNotifications: Notification[] = [
  {
    id: "1",
    type: "ORDER",
    title: "Order is on the way",
    description: "Driver Budi is delivering your order. Estimated arrival 10-15 minutes.",
    time: "Just now",
    isRead: false,
    icon: <Package className="w-5 h-5 text-[#FF6B00]" />,
  },
  {
    id: "2",
    type: "PAYMENT",
    title: "Payment successful",
    description: "Payment for order ORD-2024-001234 of Rp 82,000 has been confirmed.",
    time: "5 minutes ago",
    isRead: false,
    icon: <CreditCard className="w-5 h-5 text-[#00D9A5]" />,
  },
  {
    id: "3",
    type: "PROMO",
    title: "25% Off for Food",
    description: "Save more with our special weekend promo! Min. order Rp 50,000.",
    time: "1 hour ago",
    isRead: true,
    icon: <Tag className="w-5 h-5 text-[#FFB800]" />,
  },
  {
    id: "4",
    type: "ORDER",
    title: "Order completed",
    description: "Order ORD-2024-001233 has been delivered. Thank you for your purchase!",
    time: "2 hours ago",
    isRead: true,
    icon: <Package className="w-5 h-5 text-[#00D9A5]" />,
  },
  {
    id: "5",
    type: "SYSTEM",
    title: "App update available",
    description: "SATSET v2.1.0 is now available. Update now for new features and bug fixes.",
    time: "5 hours ago",
    isRead: true,
    icon: <Bell className="w-5 h-5 text-[#6B7280]" />,
  },
  {
    id: "6",
    type: "PROMO",
    title: "Free delivery today",
    description: "Enjoy free delivery on all orders. Valid until 23:59 tonight.",
    time: "1 day ago",
    isRead: true,
    icon: <Megaphone className="w-5 h-5 text-[#FF6B00]" />,
  },
]

type TabType = "ALL" | "ORDER" | "PROMO" | "SYSTEM"

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState<Notification[]>(mockNotifications)
  const [activeTab, setActiveTab] = useState<TabType>("ALL")

  const tabs: { id: TabType; label: string; icon: React.ReactNode }[] = [
    { id: "ALL", label: "All", icon: <Bell className="w-4 h-4" /> },
    { id: "ORDER", label: "Orders", icon: <Package className="w-4 h-4" /> },
    { id: "PROMO", label: "Promo", icon: <Tag className="w-4 h-4" /> },
    { id: "SYSTEM", label: "System", icon: <Bell className="w-4 h-4" /> },
  ]

  const filteredNotifications = notifications.filter((notification) => {
    switch (activeTab) {
      case "ORDER":
        return notification.type === "ORDER"
      case "PROMO":
        return notification.type === "PROMO"
      case "SYSTEM":
        return notification.type === "SYSTEM"
      default:
        return true
    }
  })

  const unreadCount = notifications.filter((n) => !n.isRead).length

  const markAllAsRead = () => {
    setNotifications((prev) =>
      prev.map((n) => ({ ...n, isRead: true }))
    )
  }

  const markAsRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, isRead: true } : n))
    )
  }

  const deleteNotification = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id))
  }

  return (
    <div className="min-h-screen bg-[#F5F5F5] pb-20 md:pb-28">
      {/* ============ HEADER — edge-to-edge ============ */}
      <header className="sticky top-0 z-50 bg-white border-b border-[#E0E0E0] shadow-sm">
        <div className="max-w-5xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Link href="/home" className="text-[#FF6B00]">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </Link>
              <div>
                <h1 className="text-lg font-semibold text-[#1A1A1A]">Notifications</h1>
                {unreadCount > 0 && (
                  <p className="text-sm text-[#6B7280]">{unreadCount} unread</p>
                )}
              </div>
            </div>
            {unreadCount > 0 && (
              <Button variant="ghost" size="sm" onClick={markAllAsRead} className="gap-2">
                <Check className="w-4 h-4" />
                Mark all read
              </Button>
            )}
          </div>
        </div>
      </header>

      {/* ============ MAIN CONTENT AREA — with side decorations ============ */}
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
          <svg className="absolute right-6 top-[20%] opacity-15" width="32" height="32" viewBox="0 0 32 32">
            <circle cx="4" cy="4" r="2.5" fill="#FF6B00" /><circle cx="16" cy="4" r="2.5" fill="#FF6B00" /><circle cx="28" cy="4" r="2.5" fill="#FF6B00" />
            <circle cx="4" cy="16" r="2.5" fill="#FF6B00" /><circle cx="16" cy="16" r="2.5" fill="#FF6B00" /><circle cx="28" cy="16" r="2.5" fill="#FF6B00" />
            <circle cx="4" cy="28" r="2.5" fill="#FF6B00" /><circle cx="16" cy="28" r="2.5" fill="#FF6B00" /><circle cx="28" cy="28" r="2.5" fill="#FF6B00" />
          </svg>
          <div className="absolute -left-8 top-[65%] w-24 h-24 rounded-full bg-[#FF6B00]/5" />
        </div>

        {/* ===== RIGHT decorative assets (lg only) ===== */}
        <div className="hidden lg:block fixed right-0 top-0 bottom-0 w-[calc((100vw-64rem)/2)] pointer-events-none select-none z-10" aria-hidden="true">
          <div className="absolute -right-10 top-[18%] w-36 h-36 rounded-full border-[3px] border-[#FF6B00]/12" />
          <div className="absolute right-16 top-[28%] w-8 h-8 rounded-full bg-[#FF6B00]/10" />
          <svg className="absolute left-8 top-[55%] opacity-15" width="44" height="44" viewBox="0 0 44 44">
            {[4, 14, 24, 34].map((cx) =>
              [4, 14, 24, 34].map((cy) => (
                <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="2" fill="#FF6B00" />
              ))
            )}
          </svg>
          <svg className="absolute right-8 top-[45%] opacity-10" width="36" height="36" viewBox="0 0 36 36">
            <polygon points="18,2 34,34 2,34" fill="none" stroke="#FF6B00" strokeWidth="2.5" />
          </svg>
          <div className="absolute -right-6 top-[70%] w-20 h-20 rounded-full bg-[#FF6B00]/5" />
        </div>

        {/* ============ CONSTRAINED CONTENT COLUMN ============ */}
        <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-20">

          {/* Tab Filter */}
          <div className="bg-white rounded-2xl border border-[#E5E5E5] px-4 mt-6 shadow-sm">
            <div className="flex gap-2 overflow-x-auto scrollbar-hide">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-4 py-3 text-sm font-medium whitespace-nowrap transition-colors border-b-2 ${
                    activeTab === tab.id
                      ? "border-[#FF6B00] text-[#FF6B00]"
                      : "border-transparent text-[#6B7280] hover:text-[#1A1A1A]"
                  }`}
                >
                  {tab.icon}
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Notification List */}
          <div className="py-6 space-y-3">
            {filteredNotifications.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-16 bg-white rounded-2xl border border-dashed border-gray-300">
                <div className="w-20 h-20 rounded-full bg-[#E5E5E5] flex items-center justify-center mb-4">
                  <Bell className="w-10 h-10 text-[#9E9E9E]" />
                </div>
                <h3 className="text-lg font-medium text-[#1A1A1A] mb-2">No notifications</h3>
                <p className="text-sm text-[#6B7280] text-center">
                  {activeTab === "ALL"
                    ? "No notifications yet"
                    : activeTab === "ORDER"
                      ? "No order notifications"
                      : activeTab === "PROMO"
                        ? "No promo notifications"
                        : "No system notifications"}
                </p>
              </div>
            ) : (
              filteredNotifications.map((notification) => (
                <Card
                  key={notification.id}
                  className={`overflow-hidden transition-colors ${
                    !notification.isRead ? "border-l-4 border-l-[#FF6B00]" : ""
                  }`}
                >
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                      {/* Icon */}
                      <div className="w-10 h-10 rounded-full bg-[#FAFAFA] flex items-center justify-center shrink-0">
                        {notification.icon}
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h3 className="font-medium text-[#1A1A1A]">{notification.title}</h3>
                            <p className="text-sm text-[#6B7280] mt-1 line-clamp-2">
                              {notification.description}
                            </p>
                          </div>

                          {/* Actions */}
                          <div className="flex items-center gap-1 shrink-0">
                            {!notification.isRead && (
                              <button
                                onClick={() => markAsRead(notification.id)}
                                className="p-1.5 text-[#9E9E9E] hover:text-[#00D9A5] hover:bg-gray-100 rounded-lg"
                                title="Mark as read"
                              >
                                <Check className="w-4 h-4" />
                              </button>
                            )}
                            <button
                              onClick={() => deleteNotification(notification.id)}
                              className="p-1.5 text-[#9E9E9E] hover:text-[#FF3B3B] hover:bg-gray-100 rounded-lg"
                              title="Delete"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>

                        {/* Time & Unread Indicator */}
                        <div className="flex items-center gap-2 mt-2">
                          <span className="text-xs text-[#9E9E9E]">{notification.time}</span>
                          {!notification.isRead && (
                            <span className="w-2 h-2 bg-[#FF6B00] rounded-full" />
                          )}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        </div>
      </div>

      {/* ============ BOTTOM NAVIGATION ============ */}
      <MainNavbar activeTab="home" />
    </div>
  )
}