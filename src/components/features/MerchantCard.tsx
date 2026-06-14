'use client'

import Image from 'next/image'
import { Star, Clock, MapPin } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { cn, formatCurrency } from '@/lib/utils'
import type { Merchant } from '@/types'

interface MerchantCardProps {
  merchant: Merchant
  onClick?: () => void
  className?: string
}

export function MerchantCard({ merchant, onClick, className }: MerchantCardProps) {
  return (
    <Card
      className={cn('p-0 overflow-hidden cursor-pointer active:scale-[0.99] transition-transform', className)}
      onClick={onClick}
    >
      <div className="relative h-36 w-full">
        {merchant.image ? (
          <Image src={merchant.image} alt={merchant.name} fill className="object-cover" />
        ) : (
          <div className="w-full h-full bg-secondary-100 flex items-center justify-center">
            <MapPin className="w-12 h-12 text-secondary-300" />
          </div>
        )}
        {!merchant.isOpen && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
            <Badge variant="error">Tutup</Badge>
          </div>
        )}
      </div>
      <div className="p-3">
        <h3 className="font-semibold text-body text-secondary line-clamp-1">{merchant.name}</h3>
        <div className="flex items-center gap-3 mt-1.5 text-caption text-text-secondary">
          <span className="flex items-center gap-1">
            <Star className="w-3.5 h-3.5 text-yellow-500 fill-yellow-500" />
            {merchant.rating.toFixed(1)}
          </span>
          <span className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" />
            {merchant.estimatedTime}
          </span>
        </div>
        <div className="flex items-center justify-between mt-2">
          <span className="text-caption text-text-secondary">
            Min. {formatCurrency(merchant.minimumOrder)}
          </span>
          <span className="text-caption text-primary font-medium">
            Pengiriman {formatCurrency(merchant.deliveryFee)}
          </span>
        </div>
      </div>
    </Card>
  )
}