import { useEffect } from 'react'
import styles from './App.module.css'
import { Backdrop } from './components/layout/Backdrop'
import { Footer } from './components/layout/Footer'
import { InfoPanel } from './components/layout/InfoPanel'
import { Navbar } from './components/layout/Navbar'
import { About } from './components/sections/About'
import { Contact } from './components/sections/Contact'
import { Experience } from './components/sections/Experience'
import { Hero } from './components/sections/Hero'
import { Projects } from './components/sections/Projects'
import { Skills } from './components/sections/Skills'
import { SmoothScrollProvider } from './context/SmoothScroll'
import { sections, site } from './data/portfolio'
import { useActiveSection } from './hooks/useActiveSection'
import { useMediaQuery } from './hooks/useMediaQuery'

const SECTION_IDS = sections.map((section) => section.id)

export default function App() {
  const activeId = useActiveSection(SECTION_IDS)
  // The info panel is only rendered on wide screens, so it costs nothing on phones.
  const showInfoPanel = useMediaQuery('(min-width: 1280px)')

  useEffect(() => {
    document.title = site.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', site.description)
  }, [])

  return (
    <SmoothScrollProvider>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Backdrop />
      <Navbar activeId={activeId} />

      <div className={styles.shell} data-with-panel={showInfoPanel}>
        <main id="main" className={styles.main} tabIndex={-1}>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Contact />
        </main>
        {showInfoPanel && (
          <div className={styles.panelColumn}>
            <InfoPanel activeId={activeId} />
          </div>
        )}
      </div>

      <Footer />
    </SmoothScrollProvider>
  )
}
