import { create } from 'zustand'
import type { Address } from '@/types'

interface LocationState {
  currentAddress: Address | null
  addresses: Address[]
  userLatitude: number | null
  userLongitude: number | null
  isLoadingLocation: boolean
  error: string | null
  setCurrentAddress: (address: Address | null) => void
  setAddresses: (addresses: Address[]) => void
  addAddress: (address: Address) => void
  updateAddress: (address: Address) => void
  removeAddress: (addressId: string) => void
  setUserLocation: (lat: number, lng: number) => void
  setLoadingLocation: (loading: boolean) => void
  setError: (error: string | null) => void
}

export const useLocationStore = create<LocationState>((set) => ({
  currentAddress: null,
  addresses: [],
  userLatitude: null,
  userLongitude: null,
  isLoadingLocation: false,
  error: null,
  setCurrentAddress: (address) => set({ currentAddress: address }),
  setAddresses: (addresses) => set({ addresses }),
  addAddress: (address) =>
    set((state) => ({ addresses: [...state.addresses, address] })),
  updateAddress: (address) =>
    set((state) => ({
      addresses: state.addresses.map((a) =>
        a.id === address.id ? address : a
      ),
      currentAddress:
        state.currentAddress?.id === address.id ? address : state.currentAddress,
    })),
  removeAddress: (addressId) =>
    set((state) => ({
      addresses: state.addresses.filter((a) => a.id !== addressId),
      currentAddress:
        state.currentAddress?.id === addressId ? null : state.currentAddress,
    })),
  setUserLocation: (lat, lng) =>
    set({ userLatitude: lat, userLongitude: lng }),
  setLoadingLocation: (isLoadingLocation) => set({ isLoadingLocation }),
  setError: (error) => set({ error }),
}))