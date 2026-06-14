'use client'

import { useEffect } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import { useAuthStore } from '@/store'

/**
 * Validates the persisted auth session and monitors active orders.
 * Automatically routes users/hustlers to their ongoing order detail/tracking page
 * if they attempt to navigate to root, home, or login pages while an active order is in progress.
 */
export function SessionValidator() {
  const { user, logout, isHustlerMode, setHustlerMode } = useAuthStore()
  const router = useRouter()
  const pathname = usePathname()

  useEffect(() => {
    if (!user?.id) return

    // 1. Verify the stored user ID still exists in the database
    fetch('/api/auth/me', {
      headers: { 'x-user-id': user.id },
    })
      .then((res) => res.json())
      .then((json) => {
        if (!json.success) {
          console.warn('[SessionValidator] Stale session detected, clearing auth state.')
          logout()
          return
        }

        // Check active customer orders
        fetch(`/api/orders?userId=${user.id}&status=ACTIVE`)
          .then((r) => r.json())
          .then((resC) => {
            if (resC.success && resC.data?.orders?.length > 0) {
              if (isHustlerMode) {
                // If in hustler mode but has active customer order, force customer mode and redirect to home
                setHustlerMode(false)
                router.push('/home')
              }
              return
            }

            // Detect active orders and redirect if on home/login/root pages
            const isLandingOrAuthPath =
              pathname === '/' ||
              pathname === '/home' ||
              pathname === '/hustler/home' ||
              pathname === '/login' ||
              pathname === '/register'

            if (isLandingOrAuthPath) {
              // Check active hustler orders (but DO NOT redirect from /hustler/home dashboard)
              if (user.role.toUpperCase() === 'HUSTLER' && pathname !== '/hustler/home') {
                fetch(`/api/orders?hustlerId=${user.id}&status=ACTIVE`)
                  .then((r) => r.json())
                  .then((resH) => {
                    if (resH.success && resH.data?.orders?.length > 0) {
                      const activeOrder = resH.data.orders[0]
                      setHustlerMode(true)
                      router.push(`/hustler/orders/${activeOrder.id}`)
                    }
                  })
              }
            }
          })
          .catch((err) => {
            console.error('[SessionValidator] Error checking active orders:', err)
          })
      })
      .catch(() => {
        // Network error — don't log out, might be a temporary connectivity issue
      })
  }, [user?.id, pathname, router, logout, isHustlerMode, setHustlerMode])

  return null
}

