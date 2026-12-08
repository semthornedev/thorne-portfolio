import { useEffect, useState } from 'react'
import { usePrefersReducedMotion } from './useMediaQuery'

/** Cycles through `items` every `interval` ms. Stays on the first item when reduced motion is on. */
export function useRotatingText(items: string[], interval = 3200): string {
  const reducedMotion = usePrefersReducedMotion()
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (reducedMotion || items.length < 2) return
    const timer = window.setInterval(() => setIndex((current) => (current + 1) % items.length), interval)
    return () => window.clearInterval(timer)
  }, [items.length, interval, reducedMotion])

  return reducedMotion ? (items[0] ?? '') : (items[index] ?? '')
}
