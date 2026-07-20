import { useToastStore } from '@/store/toastStore'
import { cn } from '@/utils/helpers'

export function ToastContainer() {
  const { toasts, remove } = useToastStore()

  return (
    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[600] flex flex-col gap-2 items-center pointer-events-none">
      {toasts.map((t) => (
        <div
          key={t.id}
          onClick={() => remove(t.id)}
          className={cn(
            'toast-item pointer-events-auto cursor-pointer',
            t.type === 'ok'  && 'border-l-teal',
            t.type === 'err' && 'border-l-danger',
          )}
        >
          {t.message}
        </div>
      ))}
    </div>
  )
}
