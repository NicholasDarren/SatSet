import * as React from "react"
import { cn } from "@/lib/utils"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

interface MerchantCardProps extends React.HTMLAttributes<HTMLDivElement> {
  image: string
  name: string
  rating: number
  reviewCount?: number
  type: string
  deliveryFee?: number
  deliveryTime?: string
  promo?: string
}

const MerchantCard = React.forwardRef<HTMLDivElement, MerchantCardProps>(
  (
    {
      className,
      image,
      name,
      rating,
      reviewCount = 0,
      type,
      deliveryFee = 0,
      deliveryTime,
      promo,
      ...props
    },
    ref
  ) => {
    return (
      <Card
        ref={ref}
        className={cn("overflow-hidden cursor-pointer hover:scale-[1.02] transition-transform", className)}
        {...props}
      >
        {/* Image */}
        <div className="relative aspect-[4/3] bg-[#E5E5E5]">
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover"
          />
          {promo && (
            <Badge
              variant="warning"
              className="absolute top-2 left-2"
            >
              {promo}
            </Badge>
          )}
        </div>

        {/* Content */}
        <div className="p-3">
          <h3 className="font-medium text-[#1A1A1A] truncate">{name}</h3>

          <div className="flex items-center gap-2 mt-1.5">
            {/* Rating */}
            <div className="flex items-center gap-1">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="#FFB800"
                stroke="#FFB800"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
              </svg>
              <span className="text-sm font-medium text-[#1A1A1A]">{rating}</span>
              <span className="text-xs text-[#9E9E9E]">({reviewCount})</span>
            </div>
            <span className="text-[#E5E5E5]">|</span>
            <span className="text-sm text-[#6B7280]">{type}</span>
          </div>

          <div className="flex items-center gap-3 mt-2 text-xs text-[#6B7280]">
            {deliveryTime && (
              <div className="flex items-center gap-1">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
                {deliveryTime}
              </div>
            )}
            <div className="flex items-center gap-1">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" />
                <path d="M15 18H9" />
                <path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14" />
                <circle cx="17" cy="18" r="2" />
                <circle cx="7" cy="18" r="2" />
              </svg>
              {deliveryFee === 0 ? "Free delivery" : `$${deliveryFee.toFixed(2)}`}
            </div>
          </div>
        </div>
      </Card>
    )
  }
)
MerchantCard.displayName = "MerchantCard"

export { MerchantCard }