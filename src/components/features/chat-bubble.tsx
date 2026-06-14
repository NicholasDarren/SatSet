import * as React from "react"
import { cn } from "@/lib/utils"

type ChatBubbleAlignment = "left" | "right"

interface ChatBubbleProps extends React.HTMLAttributes<HTMLDivElement> {
  alignment?: ChatBubbleAlignment
  message: string
  timestamp?: string
  isOnline?: boolean
}

const ChatBubble = React.forwardRef<HTMLDivElement, ChatBubbleProps>(
  (
    {
      className,
      alignment = "left",
      message,
      timestamp,
      isOnline,
      ...props
    },
    ref
  ) => {
    return (
      <div
        ref={ref}
        className={cn(
          "flex items-end gap-2",
          alignment === "right" && "flex-row-reverse",
          className
        )}
        {...props}
      >
        {/* Online Indicator */}
        {alignment === "left" && (
          <div className="relative shrink-0">
            <div
              className={cn(
                "w-8 h-8 rounded-full bg-[#E5E5E5] flex items-center justify-center text-xs font-medium text-[#1A1A1A]"
              )}
            >
              D
            </div>
            {isOnline && (
              <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-[#00D9A5] rounded-full border-2 border-white" />
            )}
          </div>
        )}

        {/* Bubble */}
        <div
          className={cn(
            "max-w-[75%] px-4 py-2.5 rounded-2xl",
            alignment === "left"
              ? "bg-white border border-[#E5E5E5] rounded-tl-sm"
              : "bg-[#FF6B00] text-white rounded-tr-sm"
          )}
        >
          <p className="text-sm whitespace-pre-wrap">{message}</p>
          {timestamp && (
            <p
              className={cn(
                "text-[10px] mt-1",
                alignment === "left" ? "text-[#9E9E9E]" : "text-white/70"
              )}
            >
              {timestamp}
            </p>
          )}
        </div>
      </div>
    )
  }
)
ChatBubble.displayName = "ChatBubble"

export { ChatBubble }