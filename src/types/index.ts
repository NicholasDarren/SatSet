// User Types
export type UserRole = 'customer' | 'merchant' | 'hustler' | 'admin'

export interface User {
  id: string
  name: string
  email: string
  phone: string
  major?: string
  avatar?: string
  role: UserRole
  createdAt: Date
  updatedAt: Date
}

// Address Types
export interface Address {
  id: string
  userId: string
  label: string
  address: string
  latitude: number
  longitude: number
  isDefault: boolean
  createdAt: Date
}

// Merchant Types
export type MerchantCategory = 'food' | 'package' | 'print' | 'mart'

export interface Merchant {
  id: string
  userId: string
  name: string
  description: string
  category: MerchantCategory
  address: string
  latitude: number
  longitude: number
  phone: string
  image?: string
  rating: number
  reviewCount: number
  isOpen: boolean
  openingHour: string
  closingHour: string
  minimumOrder: number
  deliveryFee: number
  estimatedTime: string
  createdAt: Date
  updatedAt: Date
}

export interface MenuItem {
  id: string
  merchantId: string
  name: string
  description: string
  price: number
  image?: string
  category: string
  isAvailable: boolean
  createdAt: Date
  updatedAt: Date
}

// Order Types
export type OrderStatus =
  | 'pending'
  | 'confirmed'
  | 'preparing'
  | 'picked_up'
  | 'on_the_way'
  | 'arriving'
  | 'delivered'
  | 'cancelled'

export type OrderType = 'food' | 'package' | 'print'

export interface Order {
  id: string
  orderId: string
  userId: string
  merchantId?: string
  driverId?: string
  type: OrderType
  status: OrderStatus
  subtotal: number
  deliveryFee: number
  serviceFee: number
  discount: number
  total: number
  deliveryAddress: Address
  deliveryTime: Date
  specialInstructions?: string
  createdAt: Date
  updatedAt: Date
}

export interface OrderItem {
  id: string
  orderId: string
  menuItemId?: string
  name: string
  price: number
  quantity: number
  subtotal: number
}

// Hustler Types
export type HustlerStatus = 'available' | 'busy' | 'offline'

export interface Hustler {
  id: string
  userId: string
  vehicleType: 'motorcycle' | 'car' | 'bicycle'
  vehicleNumber: string
  rating: number
  totalDeliveries: number
  status: HustlerStatus
  latitude?: number
  longitude?: number
  currentOrderId?: string
  createdAt: Date
  updatedAt: Date
}

// Chat Types
export type ChatType = 'customer_driver' | 'customer_merchant' | 'support'

export interface ChatRoom {
  id: string
  type: ChatType
  orderId?: string
  participants: string[]
  lastMessage?: string
  lastMessageAt?: Date
  unreadCount: number
  createdAt: Date
}

export interface ChatMessage {
  id: string
  chatRoomId: string
  senderId: string
  content: string
  type: 'text' | 'image' | 'document'
  attachmentUrl?: string
  isRead: boolean
  createdAt: Date
}

// Payment Types
export type PaymentMethod = 'wallet' | 'bank_transfer' | 'e-wallet' | 'cash'

export interface Payment {
  id: string
  orderId: string
  method: PaymentMethod
  amount: number
  status: 'pending' | 'completed' | 'failed' | 'refunded'
  transactionId?: string
  createdAt: Date
}

export interface Wallet {
  id: string
  userId: string
  balance: number
  createdAt: Date
  updatedAt: Date
}

// Review Types
export interface Review {
  id: string
  orderId: string
  userId: string
  targetId: string
  targetType: 'merchant' | 'driver'
  rating: number
  comment: string
  createdAt: Date
}

// Coupon Types
export type CouponType = 'percentage' | 'fixed'
export type CouponStatus = 'active' | 'expired' | 'used'

export interface Coupon {
  id: string
  code: string
  type: CouponType
  value: number
  minimumOrder: number
  maximumDiscount?: number
  validFrom: Date
  validUntil: Date
  status: CouponStatus
  usageCount: number
  createdAt: Date
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

export interface PaginatedResponse<T> {
  success: boolean
  data: T[]
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}