import { useEffect, useRef, useState } from 'react'

type EntryCallback = (entry: IntersectionObserverEntry) => void

// One shared observer for every element on the page keeps scroll-triggered effects cheap.
const callbacks = new WeakMap<Element, EntryCallback>()
let sharedObserver: IntersectionObserver | null = null

function getObserver(): IntersectionObserver {
  sharedObserver ??= new IntersectionObserver(
    (entries) => entries.forEach((entry) => callbacks.get(entry.target)?.(entry)),
    { rootMargin: '0px 0px -12% 0px', threshold: 0 },
  )
  return sharedObserver
}

/**
 * Reports when an element scrolls into view. By default it only fires once,
 * which is what reveal animations need.
 */
export function useInView<T extends Element>({ once = true }: { once?: boolean } = {}) {
  const ref = useRef<T>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const observer = getObserver()
    callbacks.set(element, (entry) => {
      if (entry.isIntersecting) {
        setInView(true)
        if (once) {
          observer.unobserve(element)
          callbacks.delete(element)
        }
      } else if (!once) {
        setInView(false)
      }
    })
    observer.observe(element)

    return () => {
      observer.unobserve(element)
      callbacks.delete(element)
    }
  }, [once])

  return [ref, inView] as const
}
