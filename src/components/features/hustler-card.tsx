import * as React from "react"
import { cn } from "@/lib/utils"
import { Avatar } from "@/components/ui/avatar"

interface HustlerCardProps extends React.HTMLAttributes<HTMLDivElement> {
  name: string
  avatar?: string
  rating: number
  vehicle?: string
  vehiclePlate?: string
  onCall?: () => void
  onMessage?: () => void
}

const HustlerCard = React.forwardRef<HTMLDivElement, HustlerCardProps>(
  (
    {
      className,
      name,
      avatar,
      rating,
      vehicle,
      vehiclePlate,
      onCall,
      onMessage,
      ...props
    },
    ref
  ) => {
    return (
      <div
        ref={ref}
        className={cn(
          "flex items-center gap-4 p-4 bg-white rounded-xl border border-[#E5E5E5] shadow-card",
          className
        )}
        {...props}
      >
        {/* Avatar */}
        <Avatar src={avatar} name={name} size="lg" />

        {/* Info */}
        <div className="flex-1 min-w-0">
          <h4 className="font-medium text-[#1A1A1A] truncate">{name}</h4>
          <div className="flex items-center gap-2 mt-0.5">
            <div className="flex items-center gap-1">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="#FFB800"
                stroke="#FFB800"
                strokeWidth="2"
              >
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
              </svg>
              <span className="text-sm text-[#1A1A1A]">{rating}</span>
            </div>
            {vehicle && (
              <>
                <span className="text-[#E5E5E5]">|</span>
                <span className="text-sm text-[#6B7280]">{vehicle}</span>
              </>
            )}
          </div>
          {vehiclePlate && (
            <p className="text-xs text-[#9E9E9E] mt-1 font-mono">{vehiclePlate}</p>
          )}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          {onMessage && (
            <button
              onClick={onMessage}
              className="p-2.5 rounded-full bg-[#FAFAFA] hover:bg-[#E5E5E5] transition-colors"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-[#2D3436]"
              >
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
              </svg>
            </button>
          )}
          {onCall && (
            <button
              onClick={onCall}
              className="p-2.5 rounded-full bg-[#00D9A5] hover:bg-[#00C090] transition-colors"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
            </button>
          )}
        </div>
      </div>
    )
  }
)
HustlerCard.displayName = "HustlerCard"

export { HustlerCard }