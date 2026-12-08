import type { CSSProperties, ElementType, ReactNode } from 'react'
import { useInView } from '../../hooks/useInView'
import { cx } from '../../utils/classNames'
import styles from './Reveal.module.css'

interface RevealProps {
  /** HTML tag to render, e.g. "li" or "header". Defaults to "div". */
  as?: ElementType
  /** Delay in milliseconds — use small steps (60–120ms) to stagger siblings. */
  delay?: number
  className?: string
  children: ReactNode
}

/**
 * Fades and slides its content in the first time it scrolls into view.
 * Exposes `data-visible="true"` so other stylesheets can animate children too.
 */
export function Reveal({ as: Component = 'div', delay = 0, className, children }: RevealProps) {
  const [ref, inView] = useInView<HTMLElement>()

  return (
    <Component
      ref={ref}
      className={cx(styles.reveal, className)}
      data-visible={inView}
      style={{ '--reveal-delay': `${delay}ms` } as CSSProperties}
    >
      {children}
    </Component>
  )
}
