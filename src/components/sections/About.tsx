import { about } from '../../data/portfolio'
import { CodeWindow } from '../ui/CodeWindow'
import { Icon } from '../ui/Icon'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'
import styles from './About.module.css'

export function About() {
  return (
    <Section id="about">
      <div className={styles.layout}>
        <div className={styles.story}>
          {about.paragraphs.map((paragraph, index) => (
            <Reveal key={index} delay={index * 80}>
              <p className={index === 0 ? styles.lead : styles.paragraph}>{paragraph}</p>
            </Reveal>
          ))}

          <ul className={styles.highlights}>
            {about.highlights.map((highlight, index) => (
              <Reveal as="li" key={highlight.title} delay={index * 80} className={styles.highlight}>
                <span className={styles.highlightIcon}>
                  <Icon name={highlight.icon} size={20} />
                </span>
                <h3 className={styles.highlightTitle}>{highlight.title}</h3>
                <p className={styles.highlightText}>{highlight.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>

        <div className={styles.aside}>
          <Reveal delay={100}>
            <CodeWindow fileName={about.code.fileName} code={about.code.snippet} />
          </Reveal>

          <Reveal delay={180}>
            <dl className={styles.facts}>
              {about.facts.map((fact) => (
                <div key={fact.label} className={styles.fact}>
                  <dt>{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </Section>
  )
}
