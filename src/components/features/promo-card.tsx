import * as React from "react"
import { cn } from "@/lib/utils"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

interface PromoCardProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string
  description?: string
  code?: string
  discount?: string
  expiry?: string
  image?: string
  onClick?: () => void
}

const PromoCard = React.forwardRef<HTMLDivElement, PromoCardProps>(
  (
    {
      className,
      title,
      description,
      code,
      discount,
      expiry,
      image,
      onClick,
      ...props
    },
    ref
  ) => {
    return (
      <Card
        ref={ref}
        className={cn(
          "overflow-hidden cursor-pointer hover:shadow-cardHover transition-shadow",
          className
        )}
        onClick={onClick}
        {...props}
      >
        <div className="flex">
          {/* Content */}
          <div className="flex-1 p-4">
            <div className="flex items-start justify-between gap-2">
              <div>
                {discount && (
                  <Badge variant="success" className="mb-2">
                    {discount}
                  </Badge>
                )}
                <h3 className="font-semibold text-[#1A1A1A]">{title}</h3>
                {description && (
                  <p className="text-sm text-[#6B7280] mt-1">{description}</p>
                )}
              </div>
            </div>

            <div className="flex items-center gap-3 mt-3">
              {code && (
                <div className="flex items-center gap-1.5 bg-[#FAFAFA] px-2.5 py-1 rounded-lg">
                  <span className="text-xs font-mono font-medium text-[#FF6B00]">
                    {code}
                  </span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      navigator.clipboard.writeText(code)
                    }}
                    className="text-[#9E9E9E] hover:text-[#6B7280] transition-colors"
                  >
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
                      <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
                      <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
                    </svg>
                  </button>
                </div>
              )}
              {expiry && (
                <span className="text-xs text-[#9E9E9E]">Expires {expiry}</span>
              )}
            </div>
          </div>

          {/* Image */}
          {image && (
            <div className="w-24 h-full min-h-[100px] bg-[#E5E5E5]">
              <img
                src={image}
                alt={title}
                className="w-full h-full object-cover"
              />
            </div>
          )}
        </div>
      </Card>
    )
  }
)
PromoCard.displayName = "PromoCard"

export { PromoCard }