import type { ReactNode } from 'react'
import { sections } from '../../data/portfolio'
import type { SectionId } from '../../types/portfolio'
import { cx } from '../../utils/classNames'
import { padIndex } from '../../utils/format'
import { Reveal } from './Reveal'
import styles from './Section.module.css'

interface SectionProps {
  id: SectionId
  children: ReactNode
  className?: string
}

/** Page section with the shared numbered header. Title and description come from `sections` in the data file. */
export function Section({ id, children, className }: SectionProps) {
  const index = sections.findIndex((section) => section.id === id)
  const config = sections[index]
  const titleId = `${id}-title`

  return (
    <section id={id} className={cx(styles.section, className)} aria-labelledby={titleId} tabIndex={-1}>
      <Reveal as="header" className={styles.header}>
        <span className={styles.line} aria-hidden="true" />
        <p className={styles.eyebrow}>
          <span className={styles.index}>{padIndex(index)}</span>
          <span className={styles.rule} aria-hidden="true" />
          {config.label}
        </p>
        <h2 id={titleId} className={styles.title}>
          {config.title}
        </h2>
        <p className={styles.description}>{config.description}</p>
      </Reveal>
      {children}
    </section>
  )
}
