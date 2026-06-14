import * as React from "react"
import { cn } from "@/lib/utils"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

type OrderStatus = "pending" | "confirmed" | "preparing" | "on_the_way" | "delivered" | "cancelled"

interface OrderCardProps extends React.HTMLAttributes<HTMLDivElement> {
  orderNumber: string
  merchantName: string
  merchantImage?: string
  status: OrderStatus
  items: string
  total: number
  date: string
  onClick?: () => void
}

const statusConfig: Record<OrderStatus, { label: string; variant: "default" | "warning" | "success" | "error" | "secondary" | "outline" | "muted" }> = {
  pending: { label: "Pending", variant: "warning" },
  confirmed: { label: "Confirmed", variant: "secondary" },
  preparing: { label: "Preparing", variant: "default" },
  on_the_way: { label: "On The Way", variant: "default" },
  delivered: { label: "Delivered", variant: "success" },
  cancelled: { label: "Cancelled", variant: "error" },
}

const OrderCard = React.forwardRef<HTMLDivElement, OrderCardProps>(
  (
    {
      className,
      orderNumber,
      merchantName,
      merchantImage,
      status,
      items,
      total,
      date,
      onClick,
      ...props
    },
    ref
  ) => {
    const formattedTotal = new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(total)

    const statusInfo = statusConfig[status]

    return (
      <Card
        ref={ref}
        className={cn("p-4 cursor-pointer hover:shadow-cardHover transition-shadow", className)}
        onClick={onClick}
        {...props}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            {merchantImage && (
              <div className="w-10 h-10 rounded-full overflow-hidden bg-[#E5E5E5]">
                <img
                  src={merchantImage}
                  alt={merchantName}
                  className="w-full h-full object-cover"
                />
              </div>
            )}
            <div>
              <h3 className="font-medium text-[#1A1A1A]">{merchantName}</h3>
              <p className="text-xs text-[#9E9E9E]">Order #{orderNumber}</p>
            </div>
          </div>
          <Badge variant={statusInfo.variant}>{statusInfo.label}</Badge>
        </div>

        {/* Details */}
        <div className="flex items-center justify-between text-sm">
          <div>
            <p className="text-[#6B7280]">{items}</p>
            <p className="text-xs text-[#9E9E9E] mt-1">{date}</p>
          </div>
          <div className="text-right">
            <p className="text-[#9E9E9E] text-xs">Total</p>
            <p className="font-semibold text-[#1A1A1A]">{formattedTotal}</p>
          </div>
        </div>
      </Card>
    )
  }
)
OrderCard.displayName = "OrderCard"

export { OrderCard }