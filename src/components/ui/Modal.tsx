import { useEffect, type ReactNode } from 'react'
import { X } from 'lucide-react'
import { cn } from '@/utils/helpers'

interface ModalProps {
  open: boolean
  onClose: () => void
  title: string
  subtitle?: string
  children: ReactNode
  size?: 'md' | 'lg'
  className?: string
}

export function Modal({ open, onClose, title, subtitle, children, size = 'md', className }: ModalProps) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    if (open) window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 bg-ink/60 z-[500] flex items-center justify-center p-5"
      onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
    >
      <div
        className={cn(
          'bg-white w-full relative max-h-[90vh] overflow-y-auto shadow-modal',
          size === 'md' ? 'max-w-[520px]' : 'max-w-[640px]',
          className,
        )}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-5 text-muted hover:text-ink transition-colors"
        >
          <X size={20} />
        </button>
        <div className="p-10">
          <h2 className="font-display text-xl text-ink mb-1.5">{title}</h2>
          {subtitle && (
            <p className="font-body text-sm text-muted mb-7 leading-relaxed">{subtitle}</p>
          )}
          {children}
        </div>
      </div>
    </div>
  )
}
