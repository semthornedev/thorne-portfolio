import { useEffect, useRef } from 'react'
import { useSmoothScroll } from '../../../context/SmoothScroll'
import type { Project } from '../../../types/portfolio'
import { splitHighlight } from '../../../utils/format'
import { ButtonLink } from '../../ui/Button'
import { Icon } from '../../ui/Icon'
import { TagList } from '../../ui/TagList'
import { ProjectMedia } from './ProjectCard'
import styles from './ProjectDialog.module.css'

interface ProjectDialogProps {
  /** The project to show; `null` keeps the dialog closed. */
  project: Project | null
  onClose: () => void
}

/**
 * Project details in a native <dialog>: focus is trapped while open,
 * Escape closes it, and focus returns to the card that opened it.
 */
export function ProjectDialog({ project, onClose }: ProjectDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const { setLocked } = useSmoothScroll()

  useEffect(() => {
    const dialog = dialogRef.current
    if (project && dialog && !dialog.open) {
      dialog.showModal()
      setLocked(true)
    }
  }, [project, setLocked])

  const close = () => dialogRef.current?.close()

  const handleClose = () => {
    setLocked(false)
    onClose()
  }

  const { github, live } = project?.links ?? {}

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-labelledby="project-dialog-title"
      onClose={handleClose}
      // A click on the dialog element itself (not its content) means the backdrop was clicked.
      onClick={(event) => event.target === event.currentTarget && close()}
      data-lenis-prevent
    >
      {project && (
        <div className={styles.content}>
          <header className={styles.header}>
            <div>
              <p className={styles.meta}>
                {project.category}
                <span aria-hidden="true">·</span>
                {project.status}
              </p>
              <h2 id="project-dialog-title" className={styles.title}>
                {project.name}
              </h2>
              <p className={styles.tagline}>{project.tagline}</p>
            </div>
            <button type="button" className={styles.close} onClick={close} aria-label="Close project details">
              <Icon name="close" size={20} />
            </button>
          </header>

          <div className={styles.media}>
            <ProjectMedia key={project.id} project={project} className={styles.image} />
          </div>

          <div className={styles.body}>
            <p className={styles.description}>{project.description}</p>

            {project.metrics && project.metrics.length > 0 && (
              <dl className={styles.metrics}>
                {project.metrics.map((metric) => (
                  <div key={metric.label} className={styles.metric}>
                    <dt>{metric.label}</dt>
                    <dd>{metric.value}</dd>
                  </div>
                ))}
              </dl>
            )}

            {project.highlights.length > 0 && (
              <>
                <h3 className={styles.subheading}>Key features</h3>
                <ul className={styles.highlights}>
                  {project.highlights.map((highlight) => {
                    const { title, body } = splitHighlight(highlight)
                    return (
                      <li key={highlight}>
                        <Icon name="check" size={16} className={styles.check} />
                        <p>
                          {title && <strong>{title}. </strong>}
                          {body}
                        </p>
                      </li>
                    )
                  })}
                </ul>
              </>
            )}

            <h3 className={styles.subheading}>Tech stack</h3>
            <TagList items={project.technologies} />

            {(github || live) && (
              <div className={styles.links}>
                {live && (
                  <ButtonLink href={live} icon="arrow-up-right" target="_blank" rel="noopener noreferrer">
                    Live site
                  </ButtonLink>
                )}
                {github && (
                  <ButtonLink
                    href={github}
                    variant="secondary"
                    icon="arrow-up-right"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub
                  </ButtonLink>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </dialog>
  )
}
