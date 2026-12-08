import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  type MouseEvent,
  type ReactNode,
} from 'react'
import { usePrefersReducedMotion } from '../hooks/useMediaQuery'

interface ScrollOptions {
  /** Move keyboard focus to the target (default true). */
  focus?: boolean
  /** Pixels added to the target position, e.g. a negative value to stay clear of the fixed nav. */
  offset?: number
}

interface SmoothScrollApi {
  /** Scroll to a section id (e.g. "about") or an element, and move keyboard focus there. */
  scrollTo: (target: string | HTMLElement, options?: ScrollOptions) => void
  /** Click handler for in-page links: `onClick={(event) => navigate(event, 'contact')}`. */
  navigate: (event: MouseEvent<HTMLElement>, sectionId: string) => void
  /** Pauses page scrolling while something (like a dialog) is open. */
  setLocked: (locked: boolean) => void
}

const SmoothScrollContext = createContext<SmoothScrollApi | null>(null)

/**
 * Provides the inertial "slippery" scrolling (via Lenis) for the whole page.
 * Visitors who prefer reduced motion get regular native scrolling instead.
 */
export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const reducedMotion = usePrefersReducedMotion()
  const lenisRef = useRef<Lenis | null>(null)

  useEffect(() => {
    if (reducedMotion) return
    const lenis = new Lenis({ autoRaf: true, lerp: 0.09, wheelMultiplier: 0.95 })
    lenisRef.current = lenis
    return () => {
      lenis.destroy()
      lenisRef.current = null
    }
  }, [reducedMotion])

  const scrollTo = useCallback(
    (target: string | HTMLElement, { focus = true, offset = 0 }: ScrollOptions = {}) => {
      const element = typeof target === 'string' ? document.getElementById(target) : target
      if (!element) return

      // Move focus first so keyboard and screen-reader users continue from the new section.
      if (focus) element.focus({ preventScroll: true })

      if (lenisRef.current) {
        lenisRef.current.scrollTo(element, { duration: 1.2, offset })
      } else {
        const top = element.getBoundingClientRect().top + window.scrollY + offset
        window.scrollTo({ top, behavior: reducedMotion ? 'auto' : 'smooth' })
      }
    },
    [reducedMotion],
  )

  const navigate = useCallback(
    (event: MouseEvent<HTMLElement>, sectionId: string) => {
      event.preventDefault()
      scrollTo(sectionId)
      history.replaceState(null, '', `#${sectionId}`)
    },
    [scrollTo],
  )

  const setLocked = useCallback((locked: boolean) => {
    if (locked) lenisRef.current?.stop()
    else lenisRef.current?.start()
  }, [])

  const api = useMemo(() => ({ scrollTo, navigate, setLocked }), [scrollTo, navigate, setLocked])

  return <SmoothScrollContext.Provider value={api}>{children}</SmoothScrollContext.Provider>
}

export function useSmoothScroll(): SmoothScrollApi {
  const api = useContext(SmoothScrollContext)
  if (!api) throw new Error('useSmoothScroll must be used inside <SmoothScrollProvider>')
  return api
}
