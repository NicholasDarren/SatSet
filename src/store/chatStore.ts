import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface ChatMessage {
  id: string
  sender: 'customer' | 'driver'
  text: string
  time: string
  status?: 'sent' | 'delivered' | 'read'
}

interface ChatState {
  chats: Record<string, ChatMessage[]> // orderId -> Message[]
  addMessage: (orderId: string, message: ChatMessage) => void
  getMessages: (orderId: string) => ChatMessage[]
  clearChat: (orderId: string) => void
}

export const useChatStore = create<ChatState>()(
  persist(
    (set, get) => ({
      chats: {},
      addMessage: (orderId, message) => {
        set((state) => {
          const currentChats = state.chats[orderId] || []
          return {
            chats: {
              ...state.chats,
              [orderId]: [...currentChats, message],
            },
          }
        })
      },
      getMessages: (orderId) => {
        return get().chats[orderId] || []
      },
      clearChat: (orderId) => {
        set((state) => {
          const newChats = { ...state.chats }
          delete newChats[orderId]
          return { chats: newChats }
        })
      },
    }),
    {
      name: 'satset-chats',
    }
  )
)
