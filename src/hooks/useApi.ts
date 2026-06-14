import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import type { ApiResponse, PaginatedResponse, Order, OrderStatus } from '@/types'

const API_BASE = '/api'

// Order Hooks
export function useOrders(status?: OrderStatus) {
  return useQuery({
    queryKey: ['orders', status],
    queryFn: async () => {
      const params = new URLSearchParams()
      if (status) params.set('status', status)
      const res = await fetch(`${API_BASE}/orders?${params}`)
      if (!res.ok) throw new Error('Failed to fetch orders')
      return res.json() as Promise<PaginatedResponse<Order>>
    },
  })
}

export function useOrder(orderId: string) {
  return useQuery({
    queryKey: ['order', orderId],
    queryFn: async () => {
      const res = await fetch(`${API_BASE}/orders/${orderId}`)
      if (!res.ok) throw new Error('Failed to fetch order')
      return res.json() as Promise<ApiResponse<Order>>
    },
    enabled: !!orderId,
  })
}

export function useCreateOrder() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (data: Partial<Order>) => {
      const res = await fetch(`${API_BASE}/orders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (!res.ok) throw new Error('Failed to create order')
      return res.json() as Promise<ApiResponse<Order>>
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['orders'] })
    },
  })
}

export function useUpdateOrderStatus() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async ({ orderId, status }: { orderId: string; status: OrderStatus }) => {
      const res = await fetch(`${API_BASE}/orders/${orderId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      })
      if (!res.ok) throw new Error('Failed to update order status')
      return res.json() as Promise<ApiResponse<Order>>
    },
    onSuccess: (_, { orderId }) => {
      queryClient.invalidateQueries({ queryKey: ['order', orderId] })
      queryClient.invalidateQueries({ queryKey: ['orders'] })
    },
  })
}

// Merchant Hooks
export function useMerchants(category?: string) {
  return useQuery({
    queryKey: ['merchants', category],
    queryFn: async () => {
      const params = new URLSearchParams()
      if (category) params.set('category', category)
      const res = await fetch(`${API_BASE}/merchants?${params}`)
      if (!res.ok) throw new Error('Failed to fetch merchants')
      return res.json() as Promise<PaginatedResponse<import('@/types').Merchant>>
    },
  })
}

export function useMerchant(merchantId: string) {
  return useQuery({
    queryKey: ['merchant', merchantId],
    queryFn: async () => {
      const res = await fetch(`${API_BASE}/merchants/${merchantId}`)
      if (!res.ok) throw new Error('Failed to fetch merchant')
      return res.json() as Promise<ApiResponse<import('@/types').Merchant>>
    },
    enabled: !!merchantId,
  })
}

// Hustler Hooks
export function useAvailableHustlers() {
  return useQuery({
    queryKey: ['hustlers', 'available'],
    queryFn: async () => {
      const res = await fetch(`${API_BASE}/hustlers/available`)
      if (!res.ok) throw new Error('Failed to fetch available hustlers')
      return res.json() as Promise<ApiResponse<import('@/types').Hustler[]>>
    },
  })
}

export function useHustlerStatus(hustlerId: string) {
  return useQuery({
    queryKey: ['hustler', hustlerId, 'status'],
    queryFn: async () => {
      const res = await fetch(`${API_BASE}/hustlers/${hustlerId}/status`)
      if (!res.ok) throw new Error('Failed to fetch hustler status')
      return res.json() as Promise<ApiResponse<import('@/types').Hustler>>
    },
    enabled: !!hustlerId,
    refetchInterval: 30000, // Refresh every 30 seconds
  })
}

// Address Hooks
export function useAddresses() {
  return useQuery({
    queryKey: ['addresses'],
    queryFn: async () => {
      const res = await fetch(`${API_BASE}/addresses`)
      if (!res.ok) throw new Error('Failed to fetch addresses')
      return res.json() as Promise<ApiResponse<import('@/types').Address[]>>
    },
  })
}

export function useCreateAddress() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (data: Partial<import('@/types').Address>) => {
      const res = await fetch(`${API_BASE}/addresses`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (!res.ok) throw new Error('Failed to create address')
      return res.json() as Promise<ApiResponse<import('@/types').Address>>
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['addresses'] })
    },
  })
}

// Chat Hooks
export function useChatRooms() {
  return useQuery({
    queryKey: ['chatRooms'],
    queryFn: async () => {
      const res = await fetch(`${API_BASE}/chat/rooms`)
      if (!res.ok) throw new Error('Failed to fetch chat rooms')
      return res.json() as Promise<ApiResponse<import('@/types').ChatRoom[]>>
    },
  })
}

export function useChatMessages(chatRoomId: string) {
  return useQuery({
    queryKey: ['chat', chatRoomId, 'messages'],
    queryFn: async () => {
      const res = await fetch(`${API_BASE}/chat/${chatRoomId}/messages`)
      if (!res.ok) throw new Error('Failed to fetch messages')
      return res.json() as Promise<ApiResponse<import('@/types').ChatMessage[]>>
    },
    enabled: !!chatRoomId,
  })
}

export function useSendMessage() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async ({ chatRoomId, content, type }: { chatRoomId: string; content: string; type?: string }) => {
      const res = await fetch(`${API_BASE}/chat/${chatRoomId}/messages`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content, type }),
      })
      if (!res.ok) throw new Error('Failed to send message')
      return res.json() as Promise<ApiResponse<import('@/types').ChatMessage>>
    },
    onSuccess: (_, { chatRoomId }) => {
      queryClient.invalidateQueries({ queryKey: ['chat', chatRoomId, 'messages'] })
      queryClient.invalidateQueries({ queryKey: ['chatRooms'] })
    },
  })
}