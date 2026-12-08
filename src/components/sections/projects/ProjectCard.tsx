import { useState } from 'react'
import type { Project } from '../../../types/portfolio'
import { padIndex } from '../../../utils/format'
import { trackPointer } from '../../../utils/spotlight'
import { Icon } from '../../ui/Icon'
import { TagList } from '../../ui/TagList'
import styles from './ProjectCard.module.css'
import { ProjectPreview } from './ProjectPreview'

/** Screenshot, or the illustrated preview when there is no image (or it fails to load). */
export function ProjectMedia({ project, className }: { project: Project; className?: string }) {
  const [failed, setFailed] = useState(false)

  if (project.image && !failed) {
    return (
      <img
        className={className}
        src={project.image}
        alt=""
        loading="lazy"
        decoding="async"
        onError={() => setFailed(true)}
      />
    )
  }
  return <ProjectPreview kind={project.preview} label={`${project.id}.app`} />
}

interface ProjectCardProps {
  project: Project
  index: number
  onOpen: (project: Project) => void
}

export function ProjectCard({ project, index, onOpen }: ProjectCardProps) {
  const { github, live } = project.links ?? {}

  return (
    <article className={styles.card} onPointerMove={trackPointer}>
      <div className={styles.media}>
        <ProjectMedia project={project} className={styles.image} />
        <span className={styles.status} data-status={project.status}>
          {project.status}
        </span>
        <span className={styles.number} aria-hidden="true">
          P/{padIndex(index + 1)}
        </span>
      </div>

      <div className={styles.body}>
        <p className={styles.category}>{project.category}</p>
        <h3 className={styles.title}>
          {/* The button stretches over the whole card, so clicking anywhere opens the details. */}
          <button type="button" className={styles.open} onClick={() => onOpen(project)} aria-haspopup="dialog">
            {project.name}
          </button>
        </h3>
        <p className={styles.tagline}>{project.tagline}</p>
        <TagList items={project.technologies} max={4} className={styles.tags} />

        <div className={styles.footer}>
          <span className={styles.details} aria-hidden="true">
            View details
            <Icon name="arrow-right" size={15} />
          </span>
          <div className={styles.links}>
            {github && (
              <a
                className={styles.iconLink}
                href={github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.name} on GitHub`}
                title="GitHub"
              >
                <Icon name="github" size={17} />
              </a>
            )}
            {live && (
              <a
                className={styles.iconLink}
                href={live}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.name} live site`}
                title="Live site"
              >
                <Icon name="external" size={17} />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  )
}
