import * as React from "react"
import { cn } from "@/lib/utils"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

interface MenuItemCardProps extends React.HTMLAttributes<HTMLDivElement> {
  image: string
  name: string
  description?: string
  price: number
  onAdd?: () => void
  isAvailable?: boolean
}

const MenuItemCard = React.forwardRef<HTMLDivElement, MenuItemCardProps>(
  (
    {
      className,
      image,
      name,
      description,
      price,
      onAdd,
      isAvailable = true,
      ...props
    },
    ref
  ) => {
    const formattedPrice = new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(price)

    return (
      <Card
        ref={ref}
        className={cn(
          "overflow-hidden cursor-pointer hover:shadow-cardHover transition-shadow",
          !isAvailable && "opacity-60",
          className
        )}
        {...props}
      >
        {/* Image */}
        <div className="relative aspect-square bg-[#E5E5E5]">
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover"
          />
          {!isAvailable && (
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
              <span className="text-white font-medium text-sm">Out of Stock</span>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-3">
          <h3 className="font-medium text-[#1A1A1A] truncate">{name}</h3>
          {description && (
            <p className="text-xs text-[#9E9E9E] mt-1 line-clamp-2">{description}</p>
          )}
          <div className="flex items-center justify-between mt-2">
            <span className="font-semibold text-[#FF6B00]">{formattedPrice}</span>
            {isAvailable && (
              <Button
                size="sm"
                variant="primary-orange"
                onClick={(e) => {
                  e.stopPropagation()
                  onAdd?.()
                }}
                className="h-8 w-8 p-0"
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
                  <path d="M5 12h14" />
                  <path d="M12 5v14" />
                </svg>
              </Button>
            )}
          </div>
        </div>
      </Card>
    )
  }
)
MenuItemCard.displayName = "MenuItemCard"

export { MenuItemCard }