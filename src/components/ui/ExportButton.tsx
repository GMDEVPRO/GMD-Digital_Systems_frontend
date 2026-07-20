import { useState } from 'react'
import { Download, ChevronDown } from 'lucide-react'
import { useLang } from '@/context/LangContext'
import { cn } from '@/utils/helpers'

interface ExportButtonProps {
  onExportCsv: () => void
  onExportXlsx: () => void
  className?: string
}

export function ExportButton({ onExportCsv, onExportXlsx, className }: ExportButtonProps) {
  const { t } = useLang()
  const [open, setOpen] = useState(false)

  return (
    <div className={cn('relative', className)}>
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-2 font-display text-[10px] tracking-[1.5px] uppercase px-4 py-2.5 bg-white border border-black/10 text-muted hover:border-ac hover:text-ac transition-all cursor-pointer"
      >
        <Download size={13} />
        {t('EXPORTER', 'EXPORT')}
        <ChevronDown size={11} className={cn('transition-transform', open && 'rotate-180')} />
      </button>

      {open && (
        <div className="absolute top-[calc(100%+4px)] right-0 bg-white border border-black/10 min-w-[160px] shadow-[0_4px_16px_rgba(0,0,0,0.08)] z-20">
          <button
            onClick={() => { onExportCsv(); setOpen(false) }}
            className="w-full text-left px-4 py-3 font-body text-[13px] text-ink hover:bg-[#f5f5f2] transition-colors flex items-center gap-2"
          >
            📄 {t('Exporter en CSV', 'Export as CSV')}
          </button>
          <button
            onClick={() => { onExportXlsx(); setOpen(false) }}
            className="w-full text-left px-4 py-3 font-body text-[13px] text-ink hover:bg-[#f5f5f2] transition-colors flex items-center gap-2 border-t border-black/6"
          >
            📊 {t('Exporter en Excel', 'Export as Excel')}
          </button>
        </div>
      )}
    </div>
  )
}
