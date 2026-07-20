import { useEffect, type ReactNode } from 'react'
import { X } from 'lucide-react'

interface DrawerProps {
  open: boolean
  onClose: () => void
  children: ReactNode
}

export function Drawer({ open, onClose, children }: DrawerProps) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    if (open) window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 bg-ink/50 z-[500] flex justify-end"
      onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
    >
      <div className="w-full max-w-[600px] h-screen bg-white overflow-y-auto relative shadow-modal">
        <button
          onClick={onClose}
          className="absolute top-4 right-5 text-muted hover:text-ink transition-colors z-10"
        >
          <X size={20} />
        </button>
        <div className="p-10 pt-12">{children}</div>
      </div>
    </div>
  )
}
