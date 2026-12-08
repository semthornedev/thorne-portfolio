import { useEffect, useRef } from 'react'

export interface ScrollState {
  /** Pixels scrolled from the top of the page. */
  y: number
  /** 0 at the top of the page, 1 at the bottom. */
  progress: number
}

/**
 * Calls `callback` at most once per animation frame while the page scrolls or resizes.
 * Use it for scroll-linked visuals: write to the DOM directly, or set state sparingly.
 */
export function useScrollFrame(callback: (state: ScrollState) => void): void {
  const callbackRef = useRef(callback)

  useEffect(() => {
    callbackRef.current = callback
  })

  useEffect(() => {
    let frame = 0

    const run = () => {
      frame = 0
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight
      const y = window.scrollY
      callbackRef.current({ y, progress: maxScroll > 0 ? Math.min(1, y / maxScroll) : 0 })
    }

    const schedule = () => {
      if (frame === 0) frame = requestAnimationFrame(run)
    }

    run()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      cancelAnimationFrame(frame)
    }
  }, [])
}
