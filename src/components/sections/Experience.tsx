import { useEffect, useId, useRef, useState } from 'react'
import { useSmoothScroll } from '../../context/SmoothScroll'
import { experience } from '../../data/portfolio'
import { useScrollFrame } from '../../hooks/useScrollFrame'
import type { ExperienceItem } from '../../types/portfolio'
import { splitHighlight } from '../../utils/format'
import { Icon } from '../ui/Icon'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'
import { TagList } from '../ui/TagList'
import styles from './Experience.module.css'

/** Matches the panel transition in Experience.module.css. */
const PANEL_TRANSITION_MS = 450
/** Space kept clear under the fixed navigation bar. */
const NAV_CLEARANCE = 96

const hasDetails = (item: ExperienceItem) =>
  Boolean(item.responsibilities?.length || item.achievements?.length || item.technologies?.length)

function Details({ item }: { item: ExperienceItem }) {
  return (
    <div className={styles.details}>
      {item.responsibilities && item.responsibilities.length > 0 && (
        <ul className={styles.list} aria-label="Responsibilities">
          {item.responsibilities.map((responsibility) => {
            const { title, body } = splitHighlight(responsibility)
            return (
              <li key={responsibility}>
                {title && <strong className={styles.listTitle}>{title}: </strong>}
                {body}
              </li>
            )
          })}
        </ul>
      )}

      {item.achievements && item.achievements.length > 0 && (
        <div className={styles.achievements}>
          <p className={styles.label}>Key achievements</p>
          <ul>
            {item.achievements.map((achievement) => (
              <li key={achievement}>
                <Icon name="zap" size={15} className={styles.achievementIcon} />
                {achievement}
              </li>
            ))}
          </ul>
        </div>
      )}

      {item.technologies && item.technologies.length > 0 && (
        <TagList items={item.technologies} className={styles.tags} />
      )}
    </div>
  )
}

export function Experience() {
  const timelineRef = useRef<HTMLOListElement>(null)
  const scrollTimer = useRef<number | undefined>(undefined)
  const { scrollTo } = useSmoothScroll()
  const idPrefix = useId()
  // Works like an FAQ: one entry open at a time, all closed to start with.
  const [openId, setOpenId] = useState<string | null>(null)

  // Fill the timeline's glowing line as the reader scrolls through it.
  const updateProgress = () => {
    const timeline = timelineRef.current
    if (!timeline) return
    const rect = timeline.getBoundingClientRect()
    const anchor = window.innerHeight * 0.6
    const progress = Math.min(1, Math.max(0, (anchor - rect.top) / rect.height))
    timeline.style.setProperty('--progress', progress.toFixed(3))
  }
  useScrollFrame(updateProgress)

  useEffect(() => () => window.clearTimeout(scrollTimer.current), [])

  const toggle = (id: string, card: HTMLElement | null) => {
    const opening = openId !== id
    setOpenId(opening ? id : null)

    window.clearTimeout(scrollTimer.current)
    scrollTimer.current = window.setTimeout(() => {
      // The timeline got taller or shorter without scrolling, so refresh the glowing line.
      updateProgress()
      // If an entry above closed at the same time, this card slid up; bring it back into view.
      if (opening && card && card.getBoundingClientRect().top < NAV_CLEARANCE) {
        scrollTo(card, { focus: false, offset: -NAV_CLEARANCE })
      }
    }, PANEL_TRANSITION_MS)
  }

  return (
    <Section id="experience">
      <ol ref={timelineRef} className={styles.timeline}>
        {experience.map((item) => {
          const expandable = hasDetails(item)
          const isOpen = openId === item.id
          const buttonId = `${idPrefix}-${item.id}-toggle`
          const panelId = `${idPrefix}-${item.id}-details`

          return (
            <Reveal as="li" key={item.id} className={styles.item}>
              <span className={styles.node} aria-hidden="true">
                <Icon name={item.kind === 'education' ? 'graduation' : 'briefcase'} size={16} />
              </span>

              <article
                className={styles.card}
                data-current={item.current ?? false}
                data-expandable={expandable}
                data-open={isOpen}
              >
                {/* The summary. When there are details, the whole area is the toggle button's click target. */}
                <div className={styles.summary}>
                  <div className={styles.top}>
                    <p className={styles.period}>
                      {item.startDate} — {item.endDate}
                    </p>
                    {item.current && <span className={styles.badge}>Current</span>}
                    {item.kind === 'education' && <span className={styles.badge}>Education</span>}
                  </div>

                  <h3 className={styles.role}>
                    {expandable ? (
                      <button
                        id={buttonId}
                        type="button"
                        className={styles.toggle}
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={(event) => toggle(item.id, event.currentTarget.closest('article'))}
                      >
                        {item.title}
                      </button>
                    ) : (
                      item.title
                    )}
                  </h3>
                  <p className={styles.org}>
                    {item.organization}
                    {item.location && <span className={styles.location}> · {item.location}</span>}
                  </p>
                  <p className={styles.description}>{item.description}</p>

                  {expandable && (
                    <span className={styles.more} aria-hidden="true">
                      {isOpen ? 'Hide details' : 'Show details'}
                      <Icon name="chevron-down" size={16} className={styles.chevron} />
                    </span>
                  )}
                </div>

                {expandable && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className={styles.panel}
                    inert={!isOpen}
                  >
                    <div className={styles.panelInner}>
                      <Details item={item} />
                    </div>
                  </div>
                )}
              </article>
            </Reveal>
          )
        })}
      </ol>
    </Section>
  )
}
