'use client'

import { Header } from './Header'
import { BottomNav } from './BottomNav'
import { useAuthStore } from '@/store'

interface MainLayoutProps {
  children: React.ReactNode
  showHeader?: boolean
  showBottomNav?: boolean
  headerProps?: React.ComponentProps<typeof Header>
}

export function MainLayout({
  children,
  showHeader = true,
  showBottomNav = true,
  headerProps,
}: MainLayoutProps) {
  const { isAuthenticated } = useAuthStore()

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {showHeader && <Header {...headerProps} />}
      <main className={`flex-1 ${showBottomNav ? 'pb-20' : ''}`}>
        {children}
      </main>
      {showBottomNav && isAuthenticated && <BottomNav />}
    </div>
  )
}