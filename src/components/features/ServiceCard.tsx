'use client'

import { cn } from '@/lib/utils'

interface ServiceCardProps {
  icon: React.ReactNode
  title: string
  subtitle?: string
  onClick?: () => void
  className?: string
}

export function ServiceCard({ icon, title, subtitle, onClick, className }: ServiceCardProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'flex flex-col items-center justify-center p-4 bg-surface rounded-card shadow-card min-w-[80px]',
        'active:scale-[0.97] transition-all duration-150',
        className
      )}
    >
      <div className="w-12 h-12 rounded-full bg-primary-50 flex items-center justify-center text-primary mb-2">
        {icon}
      </div>
      <span className="text-body-small font-semibold text-secondary">{title}</span>
      {subtitle && <span className="text-caption text-text-secondary mt-0.5">{subtitle}</span>}
    </button>
  )
}