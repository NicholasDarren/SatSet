import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { User } from '@/types'

interface AuthState {
  user: User | null
  token: string | null
  isAuthenticated: boolean
  isLoading: boolean
  isHustlerMode: boolean
  isOnline: boolean
  setUser: (user: User | null) => void
  setToken: (token: string | null) => void
  setLoading: (loading: boolean) => void
  setHustlerMode: (active: boolean) => void
  setIsOnline: (online: boolean) => void
  logout: () => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      isLoading: true,
      isHustlerMode: false,
      isOnline: false,
      setUser: (user) => set({ user, isAuthenticated: !!user }),
      setToken: (token) => set({ token }),
      setLoading: (isLoading) => set({ isLoading }),
      setHustlerMode: (isHustlerMode) => set((state) => ({ 
        isHustlerMode, 
        isOnline: isHustlerMode ? state.isOnline : false 
      })),
      setIsOnline: (isOnline) => set({ isOnline }),
      logout: () => set({ user: null, token: null, isAuthenticated: false, isHustlerMode: false, isOnline: false }),
    }),
    {
      name: 'satsets-auth',
      partialize: (state) => ({ 
        user: state.user, 
        token: state.token, 
        isAuthenticated: state.isAuthenticated, 
        isHustlerMode: state.isHustlerMode,
        isOnline: state.isOnline 
      }),
    }
  )
)