import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface WishlistState {
  wishlistedMerchants: string[] // merchant IDs
  toggleMerchant: (id: string, userId?: string) => Promise<void>
  isMerchantWishlisted: (id: string) => boolean
  loadWishlist: (userId: string) => Promise<void>
  clearWishlist: () => void
}

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set, get) => ({
      wishlistedMerchants: [],

      toggleMerchant: async (id, userId) => {
        // Optimistic UI update
        set((state) => {
          const isExist = state.wishlistedMerchants.includes(id)
          const newMerchants = isExist
            ? state.wishlistedMerchants.filter((mId) => mId !== id)
            : [...state.wishlistedMerchants, id]
          return { wishlistedMerchants: newMerchants }
        })

        // Sync with db
        if (userId) {
          try {
            await fetch('/api/wishlist', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
              },
              body: JSON.stringify({ userId, merchantId: id }),
            })
          } catch (err) {
            console.error('Failed to sync wishlist with DB:', err)
          }
        }
      },

      isMerchantWishlisted: (id) => get().wishlistedMerchants.includes(id),

      loadWishlist: async (userId) => {
        try {
          const res = await fetch(`/api/wishlist?userId=${userId}`)
          const json = await res.json()
          if (json.success && json.data?.merchants) {
            const ids = json.data.merchants.map((m: any) => m.id)
            set({ wishlistedMerchants: ids })
          }
        } catch (err) {
          console.error('Failed to load database wishlist:', err)
        }
      },

      clearWishlist: () => set({ wishlistedMerchants: [] }),
    }),
    {
      name: 'satset-wishlist',
    }
  )
)
