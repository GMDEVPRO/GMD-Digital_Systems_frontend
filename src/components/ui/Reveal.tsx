import type React from 'react'
import { type ReactNode } from 'react'
import { useScrollAnimStyle, type AnimVariant } from '@/hooks/useScrollAnim'

/**
 * <Reveal> wraps any child with a scroll-triggered animation.
 *
 * Usage:
 *   <Reveal variant="fade-up" delay={100}>
 *     <MyComponent />
 *   </Reveal>
 *
 * For staggered grids, use delay multiples:
 *   {items.map((item, i) => (
 *     <Reveal key={i} variant="fade-up" delay={i * 80}>
 *       <Card {...item} />
 *     </Reveal>
 *   ))}
 */
interface RevealProps {
  children: ReactNode
  variant?: AnimVariant
  delay?: number
  threshold?: number
  as?: keyof JSX.IntrinsicElements
  className?: string
  style?: React.CSSProperties
}

export function Reveal({
  children,
  variant = 'fade-up',
  delay = 0,
  threshold = 0.1,
  as: Tag = 'div',
  className = '',
  style: extraStyle,
}: RevealProps) {
  const { ref, style } = useScrollAnimStyle(variant, delay, threshold)

  return (
    // @ts-expect-error dynamic tag
    <Tag ref={ref} style={{ ...style, ...extraStyle }} className={className}>
      {children}
    </Tag>
  )
}
