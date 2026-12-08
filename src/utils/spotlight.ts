import type { PointerEvent } from 'react'

/**
 * Stores the pointer position on the element as CSS variables (--mx / --my)
 * so a card can render a soft spotlight that follows the cursor.
 */
export function trackPointer(event: PointerEvent<HTMLElement>): void {
  const element = event.currentTarget
  const rect = element.getBoundingClientRect()
  element.style.setProperty('--mx', `${event.clientX - rect.left}px`)
  element.style.setProperty('--my', `${event.clientY - rect.top}px`)
}
