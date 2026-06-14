import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium transition-colors",
  {
    variants: {
      variant: {
        default: "bg-[#FF6B00] text-white",
        secondary: "bg-[#2D3436] text-white",
        success: "bg-[#00D9A5] text-white",
        warning: "bg-[#FFB800] text-[#1A1A1A]",
        error: "bg-[#FF3B3B] text-white",
        outline: "border border-[#E5E5E5] text-[#1A1A1A]",
        muted: "bg-[#E5E5E5] text-[#6B7280]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  )
}

export { Badge, badgeVariants }