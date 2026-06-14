import * as React from "react"
import { cn } from "@/lib/utils"

interface SectionHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string
  subtitle?: string
  actionLabel?: string
  onActionClick?: () => void
}

const SectionHeader = React.forwardRef<HTMLDivElement, SectionHeaderProps>(
  ({ className, title, subtitle, actionLabel, onActionClick, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn("flex items-center justify-between mb-3", className)}
        {...props}
      >
        <div>
          <h2 className="text-base font-semibold text-[#1A1A1A] sm:text-lg">
            {title}
          </h2>
          {subtitle && (
            <p className="text-sm text-[#9E9E9E] mt-0.5">{subtitle}</p>
          )}
        </div>
        {actionLabel && (
          <button
            onClick={onActionClick}
            className="text-sm font-medium text-[#FF6B00] hover:text-[#E65C00] transition-colors"
          >
            {actionLabel}
          </button>
        )}
      </div>
    )
  }
)
SectionHeader.displayName = "SectionHeader"

export { SectionHeader }