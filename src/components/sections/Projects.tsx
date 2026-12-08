import { useMemo, useState, type CSSProperties } from 'react'
import { useSmoothScroll } from '../../context/SmoothScroll'
import { projects } from '../../data/portfolio'
import { useInView } from '../../hooks/useInView'
import type { Project } from '../../types/portfolio'
import { Button } from '../ui/Button'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'
import { ProjectCard } from './projects/ProjectCard'
import { ProjectDialog } from './projects/ProjectDialog'
import styles from './Projects.module.css'

/** How many projects show before the "Show all" button. */
const INITIAL_COUNT = 6
const ALL = 'All'

// Filter options are generated from the categories used in the data file.
const categories = [ALL, ...new Set(projects.map((project) => project.category))]

export function Projects() {
  const { scrollTo } = useSmoothScroll()
  const [category, setCategory] = useState(ALL)
  const [expanded, setExpanded] = useState(false)
  const [selected, setSelected] = useState<Project | null>(null)
  const [gridRef, inView] = useInView<HTMLUListElement>()

  const filtered = useMemo(
    () => (category === ALL ? projects : projects.filter((project) => project.category === category)),
    [category],
  )
  const visible = expanded ? filtered : filtered.slice(0, INITIAL_COUNT)
  const hiddenCount = filtered.length - visible.length

  const toggleExpanded = () => {
    if (expanded) scrollTo('projects')
    setExpanded(!expanded)
  }

  return (
    <Section id="projects">
      {categories.length > 2 && (
        <Reveal>
          <div className={styles.filters} role="group" aria-label="Filter projects by category">
            {categories.map((option) => (
              <button
                key={option}
                type="button"
                className={styles.filter}
                aria-pressed={category === option}
                onClick={() => setCategory(option)}
              >
                {option}
              </button>
            ))}
          </div>
        </Reveal>
      )}

      <p className="sr-only" role="status">
        Showing {visible.length} of {filtered.length} projects
      </p>

      <ul ref={gridRef} className={styles.grid} data-in-view={inView}>
        {visible.map((project, index) => (
          <li
            key={`${category}-${project.id}`}
            className={styles.item}
            style={{ '--i': index % INITIAL_COUNT } as CSSProperties}
          >
            <ProjectCard project={project} index={projects.indexOf(project)} onOpen={setSelected} />
          </li>
        ))}
      </ul>

      {filtered.length > INITIAL_COUNT && (
        <div className={styles.more}>
          <Button variant="secondary" onClick={toggleExpanded} aria-expanded={expanded}>
            {expanded ? 'Show fewer projects' : `Show all projects (+${hiddenCount})`}
          </Button>
        </div>
      )}

      <ProjectDialog project={selected} onClose={() => setSelected(null)} />
    </Section>
  )
}
