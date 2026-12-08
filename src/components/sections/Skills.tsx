import { useMemo, useState, type CSSProperties } from 'react'
import { skillCategories } from '../../data/portfolio'
import { useInView } from '../../hooks/useInView'
import type { Skill, SkillCategory, SkillLevel } from '../../types/portfolio'
import { trackPointer } from '../../utils/spotlight'
import { Icon } from '../ui/Icon'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'
import styles from './Skills.module.css'

const LEVELS: Record<SkillLevel, number> = { 'Core Mastery': 3, Advanced: 2, Proficient: 1 }

interface SkillEntry extends Skill {
  category: SkillCategory
}

const allSkills: SkillEntry[] = skillCategories.flatMap((category) =>
  category.skills.map((skill) => ({ ...skill, category })),
)
const featuredCount = allSkills.filter((skill) => skill.featured).length

const filters = [
  ...(featuredCount > 0 ? [{ id: 'featured', label: 'Featured', count: featuredCount }] : []),
  { id: 'all', label: 'All', count: allSkills.length },
  ...skillCategories.map((category) => ({ id: category.id, label: category.title, count: category.skills.length })),
]

function LevelMeter({ level }: { level: SkillLevel }) {
  return (
    <span className={styles.meter} aria-hidden="true">
      {[1, 2, 3].map((step) => (
        <span key={step} data-on={step <= LEVELS[level]} style={{ '--step': step } as CSSProperties} />
      ))}
    </span>
  )
}

export function Skills() {
  const [filter, setFilter] = useState(filters[0].id)
  const [gridRef, inView] = useInView<HTMLUListElement>()

  const visibleSkills = useMemo(() => {
    if (filter === 'featured') return allSkills.filter((skill) => skill.featured)
    if (filter === 'all') return allSkills
    return allSkills.filter((skill) => skill.category.id === filter)
  }, [filter])

  return (
    <Section id="skills">
      <Reveal>
        <div className={styles.filters} role="group" aria-label="Filter skills by category">
          {filters.map((option) => (
            <button
              key={option.id}
              type="button"
              className={styles.filter}
              aria-pressed={filter === option.id}
              onClick={() => setFilter(option.id)}
            >
              {option.label}
              <span className={styles.count}>{option.count}</span>
            </button>
          ))}
        </div>
      </Reveal>

      <p className="sr-only" role="status">
        Showing {visibleSkills.length} skills
      </p>

      <ul ref={gridRef} className={styles.grid} data-in-view={inView}>
        {visibleSkills.map((skill, index) => (
          // Keyed by filter so the cards replay their entrance animation when the filter changes.
          <li
            key={`${filter}-${skill.category.id}-${skill.name}`}
            className={styles.card}
            style={{ '--i': Math.min(index, 16) } as CSSProperties}
            onPointerMove={trackPointer}
          >
            <div className={styles.cardTop}>
              <span className={styles.icon}>
                <Icon name={skill.category.icon} size={18} />
              </span>
              <span className={styles.category}>{skill.category.title}</span>
              {skill.featured && filter !== 'featured' && (
                <span className={styles.star} title="Featured skill">
                  <Icon name="star" size={13} />
                  <span className="sr-only">Featured</span>
                </span>
              )}
            </div>
            <p className={styles.name}>{skill.name}</p>
            <div className={styles.level}>
              <LevelMeter level={skill.level} />
              <span className={styles.levelLabel}>{skill.level}</span>
            </div>
          </li>
        ))}
      </ul>

      <Reveal>
        <ul className={styles.legend} aria-label="Skill level legend">
          {(Object.keys(LEVELS) as SkillLevel[]).map((level) => (
            <li key={level}>
              <LevelMeter level={level} />
              {level}
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  )
}
