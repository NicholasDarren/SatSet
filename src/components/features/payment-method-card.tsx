import * as React from "react"
import { cn } from "@/lib/utils"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

interface PaymentMethodCardProps extends React.HTMLAttributes<HTMLDivElement> {
  icon: React.ReactNode
  name: string
  description?: string
  selected?: boolean
  badge?: string
  onClick?: () => void
}

const PaymentMethodCard = React.forwardRef<HTMLDivElement, PaymentMethodCardProps>(
  (
    {
      className,
      icon,
      name,
      description,
      selected,
      badge,
      onClick,
      ...props
    },
    ref
  ) => {
    return (
      <Card
        ref={ref}
        className={cn(
          "p-4 cursor-pointer transition-all",
          selected
            ? "border-2 border-[#FF6B00] bg-[#FFF7F0]"
            : "border border-[#E5E5E5] hover:border-[#D1D5DB]",
          className
        )}
        onClick={onClick}
        {...props}
      >
        <div className="flex items-center gap-4">
          {/* Icon */}
          <div
            className={cn(
              "w-12 h-12 rounded-xl flex items-center justify-center shrink-0",
              selected ? "bg-[#FF6B00]/10" : "bg-[#FAFAFA]"
            )}
          >
            <div
              className={cn(selected ? "text-[#FF6B00]" : "text-[#6B7280]")}
            >
              {icon}
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <h4 className="font-medium text-[#1A1A1A]">{name}</h4>
              {badge && <Badge variant="outline">{badge}</Badge>}
            </div>
            {description && (
              <p className="text-xs text-[#9E9E9E] mt-0.5 truncate">
                {description}
              </p>
            )}
          </div>

          {/* Selection Indicator */}
          {selected && (
            <div className="w-5 h-5 rounded-full bg-[#FF6B00] flex items-center justify-center shrink-0">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="white"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </div>
          )}
        </div>
      </Card>
    )
  }
)
PaymentMethodCard.displayName = "PaymentMethodCard"

export { PaymentMethodCard }