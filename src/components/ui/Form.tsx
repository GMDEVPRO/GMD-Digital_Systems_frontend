import { forwardRef, type InputHTMLAttributes, type SelectHTMLAttributes, type TextareaHTMLAttributes } from 'react'
import { cn } from '@/utils/helpers'

// ── Label ──
export function Label({ children, required, className }: { children: React.ReactNode; required?: boolean; className?: string }) {
  return (
    <label className={cn('form-label', className)}>
      {children} {required && <em className="not-italic text-ac">*</em>}
    </label>
  )
}

// ── Input ──
export const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement> & { label?: string; required?: boolean }>(
  ({ label, required, className, ...props }, ref) => (
    <div>
      {label && <Label required={required}>{label}</Label>}
      <input
        ref={ref}
        className={cn('form-input', className)}
        {...props}
      />
    </div>
  ),
)
Input.displayName = 'Input'

// ── Select ──
export const Select = forwardRef<HTMLSelectElement, SelectHTMLAttributes<HTMLSelectElement> & { label?: string; required?: boolean }>(
  ({ label, required, className, children, ...props }, ref) => (
    <div>
      {label && <Label required={required}>{label}</Label>}
      <select
        ref={ref}
        className={cn('form-input cursor-pointer', className)}
        {...props}
      >
        {children}
      </select>
    </div>
  ),
)
Select.displayName = 'Select'

// ── Textarea ──
export const Textarea = forwardRef<HTMLTextAreaElement, TextareaHTMLAttributes<HTMLTextAreaElement> & { label?: string; required?: boolean }>(
  ({ label, required, className, ...props }, ref) => (
    <div>
      {label && <Label required={required}>{label}</Label>}
      <textarea
        ref={ref}
        className={cn('form-input resize-y min-h-[120px]', className)}
        {...props}
      />
    </div>
  ),
)
Textarea.displayName = 'Textarea'

// ── FieldGroup ──
export function FieldGroup({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn('mb-4', className)}>{children}</div>
}

// ── Grid2 ──
export function Grid2({ children }: { children: React.ReactNode }) {
  return <div className="grid grid-cols-2 gap-3.5 mb-4 max-sm:grid-cols-1">{children}</div>
}
