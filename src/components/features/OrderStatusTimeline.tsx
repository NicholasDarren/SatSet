'use client'

import { Check, Clock, Package, Bike, MapPin, Home } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { OrderStatus } from '@/types'

interface OrderStatusTimelineProps {
  status: OrderStatus
  timestamps?: Partial<Record<OrderStatus, Date>>
  className?: string
}

const statusConfig: Record<OrderStatus, { label: string; icon: React.ElementType; description: string }> = {
  pending: { label: 'Pesanan Diterima', icon: Clock, description: 'Menunggu konfirmasi dari merchant' },
  confirmed: { label: 'Dikonfirmasi', icon: Check, description: 'Merchant menerima pesanan' },
  preparing: { label: 'Sedang Disiapkan', icon: Package, description: 'Pesanan sedang dibuat' },
  picked_up: { label: 'Diambil Driver', icon: Bike, description: 'Driver telah mengambil pesanan' },
  on_the_way: { label: 'Dalam Perjalanan', icon: Bike, description: 'Driver sedang mengantar' },
  arriving: { label: 'Tiba Sebentar Lagi', icon: MapPin, description: 'Driver hampir sampai' },
  delivered: { label: 'Selesai', icon: Home, description: 'Pesanan telah diantar' },
  cancelled: { label: 'Dibatalkan', icon: Clock, description: 'Pesanan dibatalkan' },
}

const statusOrder: OrderStatus[] = [
  'pending',
  'confirmed',
  'preparing',
  'picked_up',
  'on_the_way',
  'arriving',
  'delivered',
]

export function OrderStatusTimeline({ status, timestamps, className }: OrderStatusTimelineProps) {
  const currentIndex = statusOrder.indexOf(status)
  const isCancelled = status === 'cancelled'

  return (
    <div className={cn('bg-surface rounded-card p-4', className)}>
      <h3 className="font-semibold text-body text-secondary mb-4">Status Pesanan</h3>
      <div className="space-y-4">
        {statusOrder.map((s, index) => {
          const config = statusConfig[s]
          const Icon = config.icon
          const isCompleted = currentIndex > index
          const isCurrent = currentIndex === index
          const isPending = currentIndex < index

          return (
            <div key={s} className="flex items-start gap-3">
              <div
                className={cn(
                  'w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0',
                  isCompleted && !isCancelled ? 'bg-accent text-white' :
                  isCurrent ? 'bg-primary text-white' :
                  'bg-secondary-100 text-text-secondary'
                )}
              >
                <Icon className="w-4 h-4" />
              </div>
              <div className="flex-1 min-w-0">
                <p className={cn(
                  'font-medium text-body-small',
                  isCurrent ? 'text-secondary' : 'text-text-secondary'
                )}>
                  {config.label}
                </p>
                <p className="text-caption text-text-secondary mt-0.5">
                  {isCurrent || isCompleted ? config.description : ''}
                </p>
              </div>
              {isCompleted && !isCancelled && (
                <Check className="w-4 h-4 text-accent flex-shrink-0" />
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}