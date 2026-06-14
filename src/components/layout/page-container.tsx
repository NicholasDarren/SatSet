import * as React from "react"
import { cn } from "@/lib/utils"

interface PageContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string
  showBackButton?: boolean
  onBackClick?: () => void
  rightContent?: React.ReactNode
}

const PageContainer = React.forwardRef<HTMLDivElement, PageContainerProps>(
  (
    { className, title, showBackButton, onBackClick, rightContent, children, ...props },
    ref
  ) => {
    return (
      <div
        ref={ref}
        className={cn("min-h-screen bg-[#FAFAFA]", className)}
        {...props}
      >
        {/* Page Header */}
        {(title || showBackButton || rightContent) && (
          <div className="sticky top-0 z-30 bg-white border-b border-[#E5E5E5] px-4 py-3">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                {showBackButton && (
                  <button
                    onClick={onBackClick}
                    className="p-2 -ml-2 rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="text-[#2D3436]"
                    >
                      <path d="m15 18-6-6 6-6" />
                    </svg>
                  </button>
                )}
                {title && (
                  <h1 className="text-lg font-semibold text-[#1A1A1A]">{title}</h1>
                )}
              </div>
              {rightContent && <div className="flex items-center gap-2">{rightContent}</div>}
            </div>
          </div>
        )}

        {/* Page Content */}
        <div className="p-4 pb-24">{children}</div>
      </div>
    )
  }
)
PageContainer.displayName = "PageContainer"

export { PageContainer }