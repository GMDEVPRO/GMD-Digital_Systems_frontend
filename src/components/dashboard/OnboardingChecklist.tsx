import { useState } from 'react'
import { CheckCircle2, Circle, ChevronDown, ChevronUp } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useLang } from '@/context/LangContext'
import { MOCK_ONBOARDING, type OnboardingStep } from '@/api/mock'
import { cn } from '@/utils/helpers'

export function OnboardingChecklist() {
  const { t } = useLang()
  const navigate = useNavigate()
  const [steps, setSteps] = useState<OnboardingStep[]>(MOCK_ONBOARDING)
  const [collapsed, setCollapsed] = useState(false)

  const done  = steps.filter((s) => s.done).length
  const total = steps.length
  const pct   = Math.round((done / total) * 100)
  const allDone = done === total

  const toggle = (id: string) =>
    setSteps((prev) => prev.map((s) => s.id === id ? { ...s, done: !s.done } : s))

  if (allDone) return null // hide when complete

  return (
    <div className="bg-white border border-black/10 mb-8 overflow-hidden">
      {/* Header */}
      <button
        onClick={() => setCollapsed((v) => !v)}
        className="w-full flex items-center justify-between px-6 py-4 hover:bg-[#fafaf8] transition-colors"
      >
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="font-display text-[12px] tracking-[1.5px] uppercase text-ink">
              {t('Démarrage rapide', 'Quick start')}
            </span>
            <span className="font-body text-[11px] text-muted">
              {done}/{total} {t('complétés', 'completed')}
            </span>
          </div>
          {/* Progress bar */}
          <div className="w-32 h-1.5 bg-black/8 rounded-full overflow-hidden hidden sm:block">
            <div
              className="h-full bg-ac transition-all duration-500"
              style={{ width: `${pct}%` }}
            />
          </div>
          <span className="font-mono text-[11px] text-ac hidden sm:block">{pct}%</span>
        </div>
        {collapsed
          ? <ChevronDown size={16} className="text-muted" />
          : <ChevronUp   size={16} className="text-muted" />
        }
      </button>

      {/* Steps */}
      {!collapsed && (
        <div className="border-t border-black/10">
          {steps.map((step, i) => (
            <div
              key={step.id}
              className={cn(
                'flex items-start gap-4 px-6 py-4 border-b border-black/6 last:border-0 transition-colors',
                step.done ? 'bg-[#fafaf8]' : 'bg-white hover:bg-[#fdfcfb]',
              )}
            >
              {/* Checkbox */}
              <button
                onClick={() => toggle(step.id)}
                className="mt-0.5 flex-shrink-0 transition-transform hover:scale-110"
              >
                {step.done
                  ? <CheckCircle2 size={20} className="text-teal" />
                  : <Circle       size={20} className="text-black/20 hover:text-ac transition-colors" />
                }
              </button>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className={cn(
                  'font-body text-[13px] leading-snug',
                  step.done ? 'text-muted line-through' : 'text-ink font-medium',
                )}>
                  {t(step.title.fr, step.title.en)}
                </div>
                <div className="font-body text-[11px] text-muted mt-0.5">
                  {t(step.desc.fr, step.desc.en)}
                </div>
              </div>

              {/* Step number or action */}
              <div className="flex-shrink-0 flex items-center gap-2">
                {!step.done && step.link && (
                  <button
                    onClick={() => navigate(step.link!)}
                    className="font-display text-[9px] tracking-[1.5px] uppercase px-3 py-1.5 bg-ac text-white border-0 cursor-pointer hover:bg-ac-2 transition-colors"
                  >
                    {t('FAIRE', 'DO IT')}
                  </button>
                )}
                <span className={cn(
                  'w-6 h-6 rounded-full flex items-center justify-center font-display text-[10px]',
                  step.done ? 'bg-teal-bg text-emerald-700' : 'bg-black/6 text-muted',
                )}>
                  {i + 1}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
