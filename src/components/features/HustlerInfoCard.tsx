'use client'

import { Phone, MessageSquare, Star } from 'lucide-react'
import { Avatar } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { cn } from '@/lib/utils'
import type { Hustler } from '@/types'

interface HustlerInfoCardProps {
  hustler: Hustler
  onCall?: () => void
  onChat?: () => void
  className?: string
}

export function HustlerInfoCard({ hustler, onCall, onChat, className }: HustlerInfoCardProps) {
  return (
    <Card className={cn('p-4', className)}>
      <div className="flex items-center gap-4">
        <Avatar name={hustler.userId} size="lg" />
        <div className="flex-1 min-w-0">
          <h4 className="font-semibold text-body text-secondary">{hustler.userId}</h4>
          <div className="flex items-center gap-2 mt-1">
            <Star className="w-3.5 h-3.5 text-yellow-500 fill-yellow-500" />
            <span className="text-caption text-text-secondary">{hustler.rating.toFixed(1)}</span>
            <span className="text-caption text-text-muted">|</span>
            <span className="text-caption text-text-secondary">{hustler.totalDeliveries} pengiriman</span>
          </div>
          <div className="flex items-center gap-1 mt-1">
            <span className="text-caption text-text-secondary">{hustler.vehicleType}</span>
            <span className="text-caption text-text-muted">|</span>
            <span className="text-caption text-secondary font-medium">{hustler.vehicleNumber}</span>
          </div>
        </div>
      </div>
      <div className="flex items-center gap-2 mt-4">
        <Button variant="outline" size="sm" className="flex-1" onClick={onChat}>
          <MessageSquare className="w-4 h-4 mr-2" />
          Chat
        </Button>
        <Button variant="primary-orange" size="sm" className="flex-1" onClick={onCall}>
          <Phone className="w-4 h-4 mr-2" />
          Hubungi
        </Button>
      </div>
    </Card>
  )
}