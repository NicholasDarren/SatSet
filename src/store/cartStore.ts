import { create } from 'zustand'
import type { MenuItem } from '@/types'

export type OrderType = 'FOOD' | 'PRINT' | 'PACKAGE' | 'CUSTOM'

export interface CartItem {
  menuItem: MenuItem
  quantity: number
  notes?: string
}

interface CartState {
  items: CartItem[]
  merchantId: string | null
  merchantName: string | null
  orderType: OrderType
  totalItems: number
  subtotal: number
  couponCode: string
  couponDiscount: number
  addItem: (item: MenuItem, quantity?: number, notes?: string) => void
  removeItem: (itemId: string) => void
  updateQuantity: (itemId: string, quantity: number) => void
  clearCart: () => void
  getTotal: () => number
  setOrderType: (type: OrderType) => void
  setMerchantName: (name: string) => void
  applyCoupon: (code: string) => { success: boolean; message: string }
  removeCoupon: () => void
}

// Mock coupon database
const validCoupons: Record<string, { type: 'percentage' | 'fixed'; value: number; minOrder: number; maxDiscount?: number; label: string }> = {
  'SATSET10': { type: 'percentage', value: 10, minOrder: 20000, maxDiscount: 15000, label: '10% off (max Rp15.000)' },
  'HEMAT5K': { type: 'fixed', value: 5000, minOrder: 30000, label: 'Rp5.000 off' },
  'NEWUSER': { type: 'percentage', value: 20, minOrder: 0, maxDiscount: 25000, label: '20% off (max Rp25.000)' },
}

export const useCartStore = create<CartState>((set, get) => ({
  items: [],
  merchantId: null,
  merchantName: null,
  orderType: 'FOOD',
  totalItems: 0,
  subtotal: 0,
  couponCode: '',
  couponDiscount: 0,
  setOrderType: (type) => set({ orderType: type }),
  setMerchantName: (name) => set({ merchantName: name }),
  addItem: (menuItem, quantity = 1, notes) => {
    const { items, merchantId } = get()

    // If adding from different merchant, clear cart first
    if (merchantId && merchantId !== menuItem.merchantId) {
      set({
        items: [{ menuItem, quantity, notes }],
        merchantId: menuItem.merchantId,
        totalItems: quantity,
        subtotal: menuItem.price * quantity,
        couponCode: '',
        couponDiscount: 0,
      })
      return
    }

    const existingIndex = items.findIndex((i) => i.menuItem.id === menuItem.id)

    if (existingIndex > -1) {
      const updatedItems = [...items]
      updatedItems[existingIndex].quantity += quantity
      const newItems = updatedItems
      const newTotalItems = newItems.reduce((sum, i) => sum + i.quantity, 0)
      const newSubtotal = newItems.reduce(
        (sum, i) => sum + i.menuItem.price * i.quantity,
        0
      )
      set({ items: newItems, totalItems: newTotalItems, subtotal: newSubtotal })
    } else {
      const newItems = [...items, { menuItem, quantity, notes }]
      const newTotalItems = newItems.reduce((sum, i) => sum + i.quantity, 0)
      const newSubtotal = newItems.reduce(
        (sum, i) => sum + i.menuItem.price * i.quantity,
        0
      )
      set({
        items: newItems,
        merchantId: menuItem.merchantId,
        totalItems: newTotalItems,
        subtotal: newSubtotal,
      })
    }
  },
  removeItem: (itemId) => {
    const { items } = get()
    const newItems = items.filter((i) => i.menuItem.id !== itemId)
    const newTotalItems = newItems.reduce((sum, i) => sum + i.quantity, 0)
    const newSubtotal = newItems.reduce(
      (sum, i) => sum + i.menuItem.price * i.quantity,
      0
    )
    set({
      items: newItems,
      totalItems: newTotalItems,
      subtotal: newSubtotal,
      merchantId: newItems.length === 0 ? null : get().merchantId,
    })
  },
  updateQuantity: (itemId, quantity) => {
    if (quantity <= 0) {
      get().removeItem(itemId)
      return
    }
    const { items } = get()
    const newItems = items.map((i) =>
      i.menuItem.id === itemId ? { ...i, quantity } : i
    )
    const newTotalItems = newItems.reduce((sum, i) => sum + i.quantity, 0)
    const newSubtotal = newItems.reduce(
      (sum, i) => sum + i.menuItem.price * i.quantity,
      0
    )
    set({ items: newItems, totalItems: newTotalItems, subtotal: newSubtotal })
  },
  clearCart: () =>
    set({ items: [], merchantId: null, merchantName: null, totalItems: 0, subtotal: 0, couponCode: '', couponDiscount: 0 }),
  getTotal: () => {
    const { items } = get()
    return items.reduce((sum, i) => sum + i.menuItem.price * i.quantity, 0)
  },
  applyCoupon: (code) => {
    const upperCode = code.toUpperCase().trim()
    const coupon = validCoupons[upperCode]
    if (!coupon) {
      return { success: false, message: 'Invalid coupon code' }
    }
    const { subtotal } = get()
    if (subtotal < coupon.minOrder) {
      return { success: false, message: `Minimum order ${new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(coupon.minOrder)}` }
    }
    let discount = 0
    if (coupon.type === 'percentage') {
      discount = Math.round(subtotal * (coupon.value / 100))
      if (coupon.maxDiscount && discount > coupon.maxDiscount) {
        discount = coupon.maxDiscount
      }
    } else {
      discount = coupon.value
    }
    set({ couponCode: upperCode, couponDiscount: discount })
    return { success: true, message: `Coupon applied! ${coupon.label}` }
  },
  removeCoupon: () => {
    set({ couponCode: '', couponDiscount: 0 })
  },
}))