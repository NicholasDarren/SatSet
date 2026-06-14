"use client"

import { useState, useRef, useEffect } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ArrowLeft, Send, Image, ChevronDown, ChevronUp, Circle, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useAuthStore, type ChatMessage } from "@/store"

// Mock campus available orders for metadata fallback
const mockAvailableOrders = [
  {
    id: "ORD-20260431-001",
    customerName: "Kai",
    driverName: "Alvin",
    merchantName: "Warung Nusantara",
    status: "CONFIRMED",
  },
  {
    id: "ORD-20260431-002",
    customerName: "Greg",
    driverName: "Alvin",
    merchantName: "Kopi Kita",
    status: "DELIVERED",
  },
]

const formatStatus = (status: string) => {
  switch (status) {
    case "PENDING":
      return "Menunggu Penjemputan"
    case "CONFIRMED":
    case "PREPARING":
      return "Diproses"
    case "PICKED_UP":
    case "IN_TRANSIT":
      return "Sedang Diantar"
    case "DELIVERED":
      return "Selesai"
    case "CANCELLED":
      return "Dibatalkan"
    default:
      return status
  }
}

export default function ChatPage({ params }: { params: { orderId: string } }) {
  const { orderId } = params
  const router = useRouter()
  const { user, token } = useAuthStore()

  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([])
  const [loading, setLoading] = useState(true)
  const [inputText, setInputText] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const [orderInfoExpanded, setOrderInfoExpanded] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const isDriver = user?.role === "hustler"

  // DB order metadata state
  const [dbOrderMeta, setDbOrderMeta] = useState<any>(null)
  useEffect(() => {
    if (!orderId) return
    fetch(`/api/orders/${orderId}`)
      .then(r => r.json())
      .then(json => { if (json.success) setDbOrderMeta(json.data) })
      .catch(console.error)
  }, [orderId])

  // Find mock order for fallback
  const mockOrder = mockAvailableOrders.find((o) => o.id === orderId)

  // Resolve metadata fields from DB order or fallback to mock
  const resolvedOrderNumber = dbOrderMeta?.orderNumber ?? mockOrder?.id ?? orderId
  const resolvedMerchantName = dbOrderMeta?.merchant?.name ?? mockOrder?.merchantName ?? "Custom Order"
  const resolvedDriverName = dbOrderMeta?.hustler?.user?.name ?? mockOrder?.driverName ?? "Hustler"
  const resolvedCustomerName = dbOrderMeta?.customer?.name ?? mockOrder?.customerName ?? "Customer"
  const resolvedStatus = dbOrderMeta ? formatStatus(dbOrderMeta.status) : (mockOrder?.status ?? "Diproses")

  // Load chat history from database
  useEffect(() => {
    const fetchChatHistory = async () => {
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

        const res = await fetch(`/api/chat/${orderId}`, { headers })
        const json = await res.json()
        if (json.success && json.data?.messages) {
          const mapped: ChatMessage[] = json.data.messages.map((m: any) => ({
            id: m.id,
            sender: m.senderRole === 'driver' ? 'driver' : 'customer',
            text: m.message,
            time: new Date(m.createdAt).toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" }),
            status: m.read ? 'read' : 'sent',
          }))
          
          setChatMessages(mapped)
        }
      } catch (err) {
        console.error("Failed to fetch chat history:", err)
      } finally {
        setLoading(false)
      }
    }

    if (orderId && user) {
      fetchChatHistory()
    }
  }, [orderId, user, token])

  // Scroll to bottom when messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [chatMessages])

  const handleSendMessage = async () => {
    if (!inputText.trim()) return

    const currentText = inputText.trim()
    setInputText("")

    // Optimistic update
    const tempId = `temp_${Date.now()}`
    const newMessage: ChatMessage = {
      id: tempId,
      sender: isDriver ? "driver" : "customer",
      text: currentText,
      time: new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" }),
      status: "sent",
    }
    setChatMessages((prev) => [...prev, newMessage])

    // POST to backend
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

      const res = await fetch(`/api/chat/${orderId}`, {
        method: 'POST',
        headers,
        body: JSON.stringify({
          message: currentText,
          type: 'text'
        })
      })
      const json = await res.json()
      if (json.success && json.data) {
        const dbMsg: ChatMessage = {
          id: json.data.id,
          sender: json.data.senderRole === 'driver' ? 'driver' : 'customer',
          text: json.data.message,
          time: new Date(json.data.createdAt).toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" }),
          status: 'sent',
        }
        setChatMessages((prev) => prev.map((m) => m.id === tempId ? dbMsg : m))
      }
    } catch (err) {
      console.error("Failed to send message to DB:", err)
    }
  }

  const handleQuickReply = async (replyText: string) => {
    // Optimistic update
    const tempId = `temp_${Date.now()}`
    const newMessage: ChatMessage = {
      id: tempId,
      sender: isDriver ? "driver" : "customer",
      text: replyText,
      time: new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" }),
      status: "sent",
    }
    setChatMessages((prev) => [...prev, newMessage])

    // POST to backend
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

      const res = await fetch(`/api/chat/${orderId}`, {
        method: 'POST',
        headers,
        body: JSON.stringify({
          message: replyText,
          type: 'text'
        })
      })
      const json = await res.json()
      if (json.success && json.data) {
        const dbMsg: ChatMessage = {
          id: json.data.id,
          sender: json.data.senderRole === 'driver' ? 'driver' : 'customer',
          text: json.data.message,
          time: new Date(json.data.createdAt).toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" }),
          status: 'sent',
        }
        setChatMessages((prev) => prev.map((m) => m.id === tempId ? dbMsg : m))
      }
    } catch (err) {
      console.error("Failed to send quick reply:", err)
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  // Define quick replies based on active role
  const quickReplies = isDriver
    ? ["Saya sudah sampai di lokasi", "Pesanan sedang dipersiapkan", "Terima kasih"]
    : ["Sesuai aplikasi ya kak", "Tolong taruh di depan pintu", "Terima kasih"]

  // Display user name chatting with
  const chatPartnerName = isDriver ? resolvedCustomerName : resolvedDriverName

  return (
    <div className="min-h-screen bg-[#F5F5F5]">
      {/* ============ MAIN CONTENT AREA — with side decorations ============ */}
      <div className="relative min-h-screen flex flex-col">
        {/* ===== LEFT decorative assets (lg only) ===== */}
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

        {/* ===== RIGHT decorative assets (lg only) ===== */}
        <div className="hidden lg:block fixed right-0 top-0 bottom-0 w-[calc((100vw-64rem)/2)] pointer-events-none select-none z-10" aria-hidden="true">
          <div className="absolute -right-10 top-[18%] w-36 h-36 rounded-full border-[3px] border-[#FF6B00]/12" />
          <div className="absolute right-16 top-[28%] w-8 h-8 rounded-full bg-[#FF6B00]/10" />
          <svg className="absolute right-8 top-[45%] opacity-10" width="36" height="36" viewBox="0 0 36 36">
            <polygon points="18,2 34,34 2,34" fill="none" stroke="#FF6B00" strokeWidth="2.5" />
          </svg>
          <div className="absolute -right-6 top-[70%] w-20 h-20 rounded-full bg-[#FF6B00]/5" />
        </div>

        {/* ============ CONSTRAINED CONTENT COLUMN ============ */}
        <div className="max-w-5xl mx-auto w-full bg-[#FAFAFA] min-h-screen flex flex-col relative z-20 border-x border-[#E5E5E5] shadow-sm">
          {/* Header */}
          <div className="bg-white border-b border-[#E5E5E5] px-4 py-3 sticky top-0 z-40">
            <div className="flex items-center gap-3">
              <button onClick={() => router.back()} className="p-2 -ml-2 hover:bg-gray-100 rounded-lg">
                <ArrowLeft className="w-5 h-5 text-[#1A1A1A]" />
              </button>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <h1 className="font-semibold text-[#1A1A1A]">{chatPartnerName}</h1>
                  <div className="flex items-center gap-1 text-[#00D9A5]">
                    <Circle className="w-2 h-2 fill-current" />
                    <span className="text-xs">Online</span>
                  </div>
                </div>
                <p className="text-xs text-[#6B7280]">{resolvedOrderNumber}</p>
              </div>
            </div>
          </div>

          {/* Order Info Card - Collapsible */}
          <div className="px-4 py-2 bg-white border-b border-[#E5E5E5]">
            <button
              onClick={() => setOrderInfoExpanded(!orderInfoExpanded)}
              className="w-full flex items-center justify-between py-2"
            >
              <div className="flex items-center gap-2">
                <Badge variant="outline" className="text-xs">Order</Badge>
                <span className="text-sm text-[#6B7280] truncate max-w-[200px]">{resolvedMerchantName}</span>
              </div>
              {orderInfoExpanded ? (
                <ChevronUp className="w-4 h-4 text-[#6B7280]" />
              ) : (
                <ChevronDown className="w-4 h-4 text-[#6B7280]" />
              )}
            </button>
            {orderInfoExpanded && (
              <Card className="mb-2 mt-1">
                <CardContent className="p-3">
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div>
                      <p className="text-xs text-[#6B7280]">Nomor Pesanan</p>
                      <p className="font-medium text-[#1A1A1A]">{resolvedOrderNumber}</p>
                    </div>
                    <div>
                      <p className="text-xs text-[#6B7280]">Status</p>
                      <p className="font-medium text-[#FF6B00]">{resolvedStatus}</p>
                    </div>
                    <div>
                      <p className="text-xs text-[#6B7280]">Merchant</p>
                      <p className="font-medium text-[#1A1A1A]">{resolvedMerchantName}</p>
                    </div>
                    <div>
                      <p className="text-xs text-[#6B7280]">{isDriver ? "Pelanggan" : "Hustler"}</p>
                      <p className="font-medium text-[#1A1A1A]">{isDriver ? resolvedCustomerName : resolvedDriverName}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
            {loading ? (
              <div className="flex flex-col items-center justify-center h-full py-20">
                <div className="w-8 h-8 border-4 border-[#FF6B00] border-t-transparent rounded-full animate-spin mb-2" />
                <p className="text-xs text-gray-500 font-semibold">Memuat Obrolan...</p>
              </div>
            ) : (
              chatMessages.map((message) => {
                const isOwnMessage = isDriver ? message.sender === "driver" : message.sender === "customer"
                return (
                  <div
                    key={message.id}
                    className={`flex ${isOwnMessage ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[75%] rounded-2xl px-4 py-2 ${
                        isOwnMessage
                          ? "bg-[#FF6B00] text-white rounded-br-md"
                          : "bg-white text-[#1A1A1A] rounded-bl-md shadow-sm"
                      }`}
                    >
                      <p className="text-sm">{message.text}</p>
                      <div className={`flex items-center gap-1 mt-1 ${
                        isOwnMessage ? "justify-end" : "justify-start"
                      }`}>
                        <span className={`text-xs ${
                          isOwnMessage ? "text-white/70" : "text-[#9E9E9E]"
                        }`}>
                          {message.time}
                        </span>
                        {isOwnMessage && message.status && (
                          <span className="text-white/70">
                            {message.status === "read" ? (
                              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M9 11.75c-.69 0-1.25.56-1.25 1.25s.56 1.25 1.25 1.25 1.25-.56 1.25-1.25-.56-1.25-1.25-1.25zm-6 0c-.69 0-1.25.56-1.25 1.25s.56 1.25 1.25 1.25 1.25-.56 1.25-1.25-.56-1.25-1.25-1.25zM12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8 0-.29.02-.58.05-.86 2.36-1.05 4.23-2.98 5.21-5.37C11.07 8.33 14.05 10 17.42 10c.78 0 1.53-.09 2.25-.26.21.71.33 1.47.33 2.26 0 4.41-3.59 8-8 8z" />
                              </svg>
                            ) : (
                              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                              </svg>
                            )}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                )
              })
            )}

            {/* Typing Indicator */}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-white rounded-2xl rounded-bl-md px-4 py-3 shadow-sm">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-[#9E9E9E] rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                    <div className="w-2 h-2 bg-[#9E9E9E] rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                    <div className="w-2 h-2 bg-[#9E9E9E] rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick Replies */}
          <div className="px-4 py-2 bg-white border-t border-[#E5E5E5]">
            <div className="flex gap-2 overflow-x-auto scrollbar-hide">
              {quickReplies.map((reply) => (
                <button
                  key={reply}
                  onClick={() => handleQuickReply(reply)}
                  className="px-4 py-2 bg-[#FAFAFA] text-sm text-[#1A1A1A] rounded-full whitespace-nowrap hover:bg-[#E5E5E5] transition-colors"
                >
                  {reply}
                </button>
              ))}
            </div>
          </div>

          {/* Message Input */}
          <div className="px-4 py-3 bg-white border-t border-[#E5E5E5]">
            <div className="flex items-center gap-3">
              {/* Image Attachment Button */}
              <button className="p-2 text-[#6B7280] hover:text-[#1A1A1A] hover:bg-gray-100 rounded-lg">
                <Image className="w-5 h-5" />
              </button>

              {/* Text Input */}
              <div className="flex-1 relative">
                <textarea
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  onKeyDown={handleKeyPress}
                  placeholder="Ketik pesan..."
                  className="w-full px-4 py-3 bg-[#FAFAFA] rounded-2xl resize-none focus:outline-none focus:ring-2 focus:ring-[#FF6B00] focus:ring-offset-1 text-sm"
                  rows={1}
                  style={{ maxHeight: "100px", minHeight: "44px" }}
                />
              </div>

              {/* Send Button */}
              <Button
                variant="primary-orange"
                size="icon"
                onClick={handleSendMessage}
                disabled={!inputText.trim()}
                className="shrink-0"
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}