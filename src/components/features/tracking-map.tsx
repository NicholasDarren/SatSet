import * as React from "react"
import { cn } from "@/lib/utils"
import { Card } from "@/components/ui/card"

interface TrackingMapProps extends React.HTMLAttributes<HTMLDivElement> {
  latitude?: number
  longitude?: number
  destination?: string
  pickup?: string
}

const TrackingMap = React.forwardRef<HTMLDivElement, TrackingMapProps>(
  (
    { className, latitude, longitude, destination, pickup, ...props },
    ref
  ) => {
    return (
      <Card
        ref={ref}
        className={cn(
          "relative overflow-hidden bg-[#E5E5E5] aspect-video",
          className
        )}
        {...props}
      >
        {/* Placeholder Map */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#E5E5E5] to-[#D1D5DB]">
          {/* Grid Pattern */}
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `
                linear-gradient(to right, #CBD5E1 1px, transparent 1px),
                linear-gradient(to bottom, #CBD5E1 1px, transparent 1px)
              `,
              backgroundSize: "24px 24px",
            }}
          />

          {/* Center Cross */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative">
              {/* Road */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-32 bg-[#9E9E9E] rounded-full" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-2 bg-[#9E9E9E] rounded-full" />

              {/* Pulsing Dot */}
              <div className="w-4 h-4 bg-[#FF6B00] rounded-full animate-pulse" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-[#FF6B00]/20 rounded-full animate-ping" />
            </div>
          </div>

          {/* Pickup Marker */}
          {pickup && (
            <div className="absolute top-4 left-4 flex items-center gap-2 bg-white px-3 py-2 rounded-full shadow-md">
              <div className="w-2 h-2 bg-[#00D9A5] rounded-full" />
              <span className="text-xs font-medium text-[#1A1A1A] truncate max-w-[100px]">
                {pickup}
              </span>
            </div>
          )}

          {/* Destination Marker */}
          {destination && (
            <div className="absolute bottom-4 right-4 flex items-center gap-2 bg-white px-3 py-2 rounded-full shadow-md">
              <div className="w-2 h-2 bg-[#FF6B00] rounded-full" />
              <span className="text-xs font-medium text-[#1A1A1A] truncate max-w-[100px]">
                {destination}
              </span>
            </div>
          )}
        </div>

        {/* Coordinates (Optional Debug Info) */}
        {(latitude || longitude) && (
          <div className="absolute bottom-4 left-4 bg-black/50 text-white text-xs px-2 py-1 rounded">
            {latitude?.toFixed(6)}, {longitude?.toFixed(6)}
          </div>
        )}
      </Card>
    )
  }
)
TrackingMap.displayName = "TrackingMap"

export { TrackingMap }