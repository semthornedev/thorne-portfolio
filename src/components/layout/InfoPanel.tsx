import { useState } from 'react'
import { about, contact, experience, profile, projects, sections, skillCategories, socials } from '../../data/portfolio'
import { useClock } from '../../hooks/useClock'
import { useScrollFrame } from '../../hooks/useScrollFrame'
import type { Fact, SectionId } from '../../types/portfolio'
import { padIndex } from '../../utils/format'
import { Icon } from '../ui/Icon'
import styles from './InfoPanel.module.css'

/* Summaries derived from the data file — nothing here needs editing by hand. */

interface BarItem {
  label: string
  value: number
}

const skillBars: BarItem[] = skillCategories.map((category) => ({
  label: category.title,
  value: category.skills.length,
}))

const projectBars: BarItem[] = Array.from(
  projects.reduce((counts, project) => counts.set(project.status, (counts.get(project.status) ?? 0) + 1), new Map<string, number>()),
  ([label, value]) => ({ label, value }),
)

const currentRole = experience.find((item) => item.current)
const firstWorkYear = Math.min(
  ...experience.filter((item) => item.kind === 'work').map((item) => Number.parseInt(item.startDate, 10) || Infinity),
)
const telegram = socials.find((social) => social.icon === 'telegram')

function DetailList({ items }: { items: Fact[] }) {
  return (
    <dl className={styles.details}>
      {items.map((item) => (
        <div key={item.label} className={styles.detail}>
          <dt>{item.label}</dt>
          <dd>{item.value}</dd>
        </div>
      ))}
    </dl>
  )
}

function BarList({ items, unit }: { items: BarItem[]; unit: string }) {
  const max = Math.max(...items.map((item) => item.value), 1)
  return (
    <ul className={styles.bars}>
      {items.map((item) => (
        <li key={item.label} className={styles.bar}>
          <span className={styles.barLabel}>{item.label}</span>
          <span className={styles.barValue}>
            {item.value}
            <span className="sr-only"> {unit}</span>
          </span>
          <span className={styles.barTrack} aria-hidden="true">
            <span style={{ transform: `scaleX(${item.value / max})` }} />
          </span>
        </li>
      ))}
    </ul>
  )
}

function SectionDetails({ sectionId }: { sectionId: SectionId }) {
  switch (sectionId) {
    case 'home':
      return (
        <DetailList
          items={[
            { label: 'Role', value: profile.role },
            { label: 'Focus', value: profile.focus },
            { label: 'Based in', value: profile.location },
          ]}
        />
      )
    case 'about':
      return <DetailList items={about.facts.slice(0, 4)} />
    case 'skills':
      return <BarList items={skillBars} unit="skills" />
    case 'projects':
      return (
        <>
          <p className={styles.bigNumber}>
            {projects.length}
            <span>projects</span>
          </p>
          <BarList items={projectBars} unit="projects" />
        </>
      )
    case 'experience':
      return (
        <DetailList
          items={[
            ...(currentRole ? [{ label: 'Current role', value: `${currentRole.title} · ${currentRole.organization}` }] : []),
            ...(Number.isFinite(firstWorkYear) ? [{ label: 'Working since', value: String(firstWorkYear) }] : []),
            { label: 'Positions', value: String(experience.filter((item) => item.kind === 'work').length) },
          ]}
        />
      )
    case 'contact':
      return (
        <DetailList
          items={[
            { label: 'Email', value: profile.email },
            ...(telegram ? [{ label: 'Telegram', value: telegram.handle }] : []),
            { label: 'Response', value: contact.responseTime },
          ]}
        />
      )
  }
}

/**
 * Desktop-only side panel that follows the reader through the page:
 * current section, contextual facts, scroll progress and local time.
 */
export function InfoPanel({ activeId }: { activeId: SectionId }) {
  const index = Math.max(
    0,
    sections.findIndex((section) => section.id === activeId),
  )
  const section = sections[index]
  const time = useClock(profile.timezone)
  const [percent, setPercent] = useState(0)

  useScrollFrame(({ progress }) => setPercent(Math.round(progress * 100)))

  return (
    <aside className={styles.panel} aria-label="Page overview">
      <div className={styles.top}>
        <span className={styles.live}>
          <span className={styles.pulse} aria-hidden="true" />
          Overview
        </span>
        <span className={styles.time}>
          <Icon name="clock" size={13} />
          <span className="sr-only">Local time in {profile.location}: </span>
          {time}
        </span>
      </div>

      {/* Keyed by section so the content fades in each time the section changes. */}
      <div key={section.id} className={styles.current}>
        <p className={styles.counter}>
          <span>{padIndex(index)}</span> / {padIndex(sections.length - 1)}
        </p>
        <p className={styles.title}>{section.label}</p>
        <p className={styles.description}>{section.description}</p>
      </div>

      <ol className={styles.steps} aria-hidden="true">
        {sections.map((item, itemIndex) => (
          <li key={item.id} data-state={itemIndex < index ? 'done' : itemIndex === index ? 'active' : 'next'} />
        ))}
      </ol>

      <div key={`details-${section.id}`} className={styles.context}>
        <SectionDetails sectionId={section.id} />
      </div>

      <div className={styles.progress}>
        <div className={styles.progressMeta}>
          <span>Scrolled</span>
          <span>{percent}%</span>
        </div>
        <div className={styles.track} aria-hidden="true">
          <span style={{ transform: `scaleX(${percent / 100})` }} />
        </div>
      </div>

      <p className={styles.status} data-available={profile.availability.isAvailable}>
        <span className={styles.statusDot} aria-hidden="true" />
        {profile.availability.label}
      </p>
    </aside>
  )
}
