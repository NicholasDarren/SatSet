import * as React from "react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

interface CartItemProps extends React.HTMLAttributes<HTMLDivElement> {
  name: string
  image?: string
  price: number
  quantity: number
  notes?: string
  onQuantityChange?: (quantity: number) => void
  onRemove?: () => void
}

const CartItem = React.forwardRef<HTMLDivElement, CartItemProps>(
  (
    {
      className,
      name,
      image,
      price,
      quantity,
      notes,
      onQuantityChange,
      onRemove,
      ...props
    },
    ref
  ) => {
    const formattedPrice = new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(price * quantity)

    return (
      <div
        ref={ref}
        className={cn(
          "flex items-center gap-3 p-3 bg-white rounded-xl border border-[#E5E5E5]",
          className
        )}
        {...props}
      >
        {/* Image */}
        {image && (
          <div className="w-16 h-16 rounded-lg overflow-hidden bg-[#E5E5E5] shrink-0">
            <img
              src={image}
              alt={name}
              className="w-full h-full object-cover"
            />
          </div>
        )}

        {/* Content */}
        <div className="flex-1 min-w-0">
          <h4 className="font-medium text-[#1A1A1A] truncate">{name}</h4>
          {notes && (
            <p className="text-xs text-[#9E9E9E] mt-0.5 truncate">{notes}</p>
          )}
          <p className="text-sm font-semibold text-[#FF6B00] mt-1">
            {formattedPrice}
          </p>
        </div>

        {/* Quantity Controls */}
        <div className="flex items-center gap-2">
          <div className="flex items-center border border-[#E5E5E5] rounded-lg">
            <button
              onClick={() => onQuantityChange?.(Math.max(0, quantity - 1))}
              className="w-8 h-8 flex items-center justify-center text-[#6B7280] hover:bg-gray-50 transition-colors rounded-l-lg"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M5 12h14" />
              </svg>
            </button>
            <span className="w-8 h-8 flex items-center justify-center text-sm font-medium text-[#1A1A1A]">
              {quantity}
            </span>
            <button
              onClick={() => onQuantityChange?.(quantity + 1)}
              className="w-8 h-8 flex items-center justify-center text-[#6B7280] hover:bg-gray-50 transition-colors rounded-r-lg"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M5 12h14" />
                <path d="M12 5v14" />
              </svg>
            </button>
          </div>
          {onRemove && (
            <button
              onClick={onRemove}
              className="p-2 text-[#FF3B3B] hover:bg-red-50 rounded-lg transition-colors"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M3 6h18" />
                <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
                <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
              </svg>
            </button>
          )}
        </div>
      </div>
    )
  }
)
CartItem.displayName = "CartItem"

export { CartItem }