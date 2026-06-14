// Simplified order type for placed orders (no full Address object needed)
// Used as a type helper for mapping DB responses in components
export interface PlacedOrder {
  id: string
  orderNumber: string
  customerId: string
  merchantId: string | null
  merchantName: string | null
  hustlerId: string | null
  hustlerName: string | null
  hustlerPhone?: string | null
  customerName: string | null
  status: string // PENDING, CONFIRMED, PREPARING, PICKED_UP, IN_TRANSIT, DELIVERED, CANCELLED
  orderType: string // FOOD, PRINT, PACKAGE, CUSTOM
  items: { name: string; quantity: number; price: number }[]
  subtotal: number
  deliveryFee: number
  zoneFee: number
  discount: number
  total: number
  deliveryZone: string
  deliveryPlace: string
  paymentMethod: string
  notes: string
  createdAt: string
}
