import { useEffect, useRef, useState, type RefObject } from 'react'

export type AnimVariant =
  | 'fade-up'      // slide up + fade in  (default, most used)
  | 'fade-in'      // fade in only
  | 'fade-left'    // slide from left
  | 'fade-right'   // slide from right
  | 'scale-up'     // scale from 95% + fade
  | 'stagger'      // parent — children animate one by one

interface UseScrollAnimOptions {
  variant?: AnimVariant
  delay?: number          // ms delay before animation (for stagger children)
  threshold?: number      // 0-1, how much of element must be visible
  once?: boolean          // animate only once (default true)
  rootMargin?: string     // IntersectionObserver rootMargin
}

/**
 * Returns a ref + className string to attach to any element.
 * The element will animate in when it enters the viewport.
 *
 * Usage:
 *   const { ref, cls } = useScrollAnim({ variant: 'fade-up' })
 *   <div ref={ref} className={cls}>...</div>
 */
export function useScrollAnim({
  variant = 'fade-up',
  delay = 0,
  threshold = 0.12,
  once = true,
  rootMargin = '0px 0px -40px 0px',
}: UseScrollAnimOptions = {}) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          if (once) observer.unobserve(el)
        } else if (!once) {
          setVisible(false)
        }
      },
      { threshold, rootMargin },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold, rootMargin, once])

  // Build the className dynamically
  const base = 'transition-all duration-700 ease-out'
  const delayClass = delay ? `delay-[${delay}ms]` : ''

  const hidden: Record<AnimVariant, string> = {
    'fade-up':    'opacity-0 translate-y-8',
    'fade-in':    'opacity-0',
    'fade-left':  'opacity-0 -translate-x-8',
    'fade-right': 'opacity-0 translate-x-8',
    'scale-up':   'opacity-0 scale-95',
    'stagger':    'opacity-0 translate-y-4',
  }

  const shown: Record<AnimVariant, string> = {
    'fade-up':    'opacity-100 translate-y-0',
    'fade-in':    'opacity-100',
    'fade-left':  'opacity-100 translate-x-0',
    'fade-right': 'opacity-100 translate-x-0',
    'scale-up':   'opacity-100 scale-100',
    'stagger':    'opacity-100 translate-y-0',
  }

  const cls = [
    base,
    delayClass,
    visible ? shown[variant] : hidden[variant],
  ].filter(Boolean).join(' ')

  return { ref, cls, visible }
}

/**
 * Hook for staggered children animation.
 * Returns refs+classes for each child.
 *
 * Usage:
 *   const items = useStagger(3, { baseDelay: 100, step: 80 })
 *   items.map(({ ref, cls }, i) => <div key={i} ref={ref} className={cls}>...</div>)
 */
export function useStagger(
  count: number,
  { baseDelay = 0, step = 100, variant = 'fade-up' as AnimVariant } = {},
) {
  return Array.from({ length: count }).map((_, i) =>
    // eslint-disable-next-line react-hooks/rules-of-hooks
    useScrollAnim({ variant, delay: baseDelay + i * step }),
  )
}

/**
 * Simple wrapper: returns just ref and a style object (for inline style delay).
 * Useful when Tailwind's arbitrary delay classes aren't purged correctly.
 */
export function useScrollAnimStyle(
  variant: AnimVariant = 'fade-up',
  delay = 0,
  threshold = 0.12,
): { ref: RefObject<HTMLDivElement>; style: React.CSSProperties; visible: boolean } {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) { setVisible(true); observer.unobserve(el) }
      },
      { threshold, rootMargin: '0px 0px -40px 0px' },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold])

  const transforms: Record<AnimVariant, string> = {
    'fade-up':    'translateY(32px)',
    'fade-in':    'translateY(0)',
    'fade-left':  'translateX(-32px)',
    'fade-right': 'translateX(32px)',
    'scale-up':   'scale(0.95)',
    'stagger':    'translateY(16px)',
  }

  const style: React.CSSProperties = {
    opacity:         visible ? 1 : 0,
    transform:       visible ? 'none' : transforms[variant],
    transition:      `opacity 0.65s ease-out ${delay}ms, transform 0.65s ease-out ${delay}ms`,
    willChange:      'opacity, transform',
  }

  return { ref, style, visible }
}
