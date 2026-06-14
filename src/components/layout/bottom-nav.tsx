import * as React from "react"
import { cn } from "@/lib/utils"

type NavItem = {
  label: string
  icon: React.ReactNode
  active?: boolean
  badge?: number
  onClick?: () => void
}

interface BottomNavProps extends React.HTMLAttributes<HTMLDivElement> {
  items: NavItem[]
}

const BottomNav = React.forwardRef<HTMLDivElement, BottomNavProps>(
  ({ className, items, ...props }, ref) => {
    return (
      <nav
        ref={ref}
        className={cn(
          "fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-[#E5E5E5] px-2 py-2 sm:hidden",
          className
        )}
        {...props}
      >
        <div className="flex items-center justify-around">
          {items.map((item, index) => (
            <button
              key={index}
              onClick={item.onClick}
              className={cn(
                "flex flex-col items-center justify-center gap-1 p-2 min-w-[60px] rounded-lg transition-colors",
                item.active
                  ? "text-[#FF6B00]"
                  : "text-[#9E9E9E] hover:text-[#2D3436] hover:bg-gray-50"
              )}
            >
              <div className="relative">
                {item.icon}
                {item.badge && item.badge > 0 && (
                  <span className="absolute -top-1 -right-1 min-w-[14px] h-[14px] flex items-center justify-center rounded-full bg-[#FF3B3B] text-white text-[10px] font-medium px-0.5">
                    {item.badge > 9 ? "9+" : item.badge}
                  </span>
                )}
              </div>
              <span className="text-[10px] font-medium">{item.label}</span>
            </button>
          ))}
        </div>
      </nav>
    )
  }
)
BottomNav.displayName = "BottomNav"

export { BottomNav }