import { useEffect, useRef, useState, type MouseEvent } from 'react'
import { useSmoothScroll } from '../../context/SmoothScroll'
import { profile, sections } from '../../data/portfolio'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import { useScrollFrame } from '../../hooks/useScrollFrame'
import type { SectionId } from '../../types/portfolio'
import { getInitials } from '../../utils/format'
import { DownloadCvButton } from '../ui/DownloadCvButton'
import { Icon } from '../ui/Icon'
import { ThemeToggle } from '../ui/ThemeToggle'
import styles from './Navbar.module.css'

export function Navbar({ activeId }: { activeId: SectionId }) {
  const { navigate } = useSmoothScroll()
  const isDesktop = useMediaQuery('(min-width: 900px)')
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const headerRef = useRef<HTMLElement>(null)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const progressRef = useRef<HTMLSpanElement>(null)

  // The mobile menu only exists below the desktop breakpoint.
  const menuVisible = menuOpen && !isDesktop

  useScrollFrame(({ y, progress }) => {
    setScrolled(y > 8)
    progressRef.current?.style.setProperty('transform', `scaleX(${progress})`)
  })

  // Close the mobile menu with Escape or by clicking outside the header.
  useEffect(() => {
    if (!menuVisible) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        menuButtonRef.current?.focus()
      }
    }
    const onPointerDown = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) setMenuOpen(false)
    }

    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('pointerdown', onPointerDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('pointerdown', onPointerDown)
    }
  }, [menuVisible])

  const handleNavigate = (event: MouseEvent<HTMLAnchorElement>, id: SectionId) => {
    setMenuOpen(false)
    navigate(event, id)
  }

  return (
    <header ref={headerRef} className={styles.header} data-scrolled={scrolled || menuVisible}>
      <div className={styles.inner}>
        <a
          href="#home"
          className={styles.brand}
          onClick={(event) => handleNavigate(event, 'home')}
          aria-label={`${profile.name}, back to top`}
        >
          <span className={styles.mark} aria-hidden="true">
            {getInitials(profile.name)}
          </span>
          <span className={styles.brandText} aria-hidden="true">
            {profile.handle}
          </span>
        </a>

        <nav aria-label="Primary">
          <ul id="primary-menu" className={styles.menu} data-open={menuVisible}>
            {sections.map((section) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  className={styles.link}
                  aria-current={activeId === section.id ? 'true' : undefined}
                  onClick={(event) => handleNavigate(event, section.id)}
                >
                  {section.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.actions}>
          <DownloadCvButton size="sm" label="CV" className={styles.resume} />
          <ThemeToggle />
          <button
            ref={menuButtonRef}
            type="button"
            className={styles.menuButton}
            aria-expanded={menuVisible}
            aria-controls="primary-menu"
            aria-label={menuVisible ? 'Close menu' : 'Open menu'}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <Icon name={menuVisible ? 'close' : 'menu'} size={20} />
          </button>
        </div>
      </div>
      <span ref={progressRef} className={styles.progress} aria-hidden="true" />
    </header>
  )
}
