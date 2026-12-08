import type { CSSProperties } from 'react'
import { useSmoothScroll } from '../../context/SmoothScroll'
import { profile } from '../../data/portfolio'
import { useRotatingText } from '../../hooks/useRotatingText'
import { ButtonLink } from '../ui/Button'
import { DownloadCvButton } from '../ui/DownloadCvButton'
import { Icon } from '../ui/Icon'
import { Reveal } from '../ui/Reveal'
import { SocialLinks } from '../ui/SocialLinks'
import { TechLogo } from '../ui/TechLogo'
import styles from './Hero.module.css'

function Portrait() {
  return (
    <figure className={styles.portrait}>
      {/* Tech logos spaced evenly around a slowly turning ring; each logo stays upright. */}
      <div className={styles.orbit} aria-hidden="true">
        {profile.heroTech.map((name, index) => (
          <span
            key={name}
            className={styles.orbitSlot}
            style={{ '--angle': `${(360 / profile.heroTech.length) * index}deg` } as CSSProperties}
          >
            <span className={styles.orbitBadge}>
              <TechLogo name={name} className={styles.orbitLogo} />
            </span>
          </span>
        ))}
      </div>
      <div className={styles.stage}>
        {/* Studio-style backdrop card. The cut-out photo rises above its top edge. */}
        <div className={styles.backdrop} aria-hidden="true">
          <span className={styles.corner} data-pos="tl" />
          <span className={styles.corner} data-pos="tr" />
          <span className={styles.corner} data-pos="bl" />
          <span className={styles.corner} data-pos="br" />
        </div>
        <div className={styles.photoClip}>
          <img
            className={styles.photo}
            src={profile.photo.src}
            alt={profile.photo.alt}
            fetchPriority="high"
            decoding="async"
          />
        </div>
      </div>
      <figcaption className={styles.caption}>
        <span>
          <Icon name="code" size={14} />
          {profile.handle}
        </span>
        <span>
          <Icon name="map-pin" size={14} />
          {profile.location}
        </span>
      </figcaption>
    </figure>
  )
}

export function Hero() {
  const { navigate } = useSmoothScroll()
  const role = useRotatingText(profile.roles)

  return (
    <section id="home" className={styles.hero} aria-labelledby="home-title" tabIndex={-1}>
      <div className={styles.layout}>
        <div className={styles.content}>
          <Reveal>
            <p className={styles.status} data-available={profile.availability.isAvailable}>
              <span className={styles.statusDot} aria-hidden="true" />
              {profile.availability.label}
            </p>
          </Reveal>

          <Reveal delay={80}>
            <p className={styles.greeting}>
              <span aria-hidden="true">&gt;_</span> Hello, I&rsquo;m
            </p>
            <h1 id="home-title" className={styles.name}>
              {profile.name}
            </h1>
          </Reveal>

          <Reveal delay={160}>
            <p className={styles.role}>
              <span className="sr-only">{profile.roles.join(', ')}</span>
              <span key={role} className={styles.roleText} aria-hidden="true">
                {role}
              </span>
              <span className={styles.caret} aria-hidden="true" />
            </p>
          </Reveal>

          <Reveal delay={240}>
            <p className={styles.intro}>{profile.intro}</p>
          </Reveal>

          <Reveal delay={320} className={styles.actions}>
            <ButtonLink href="#projects" icon="arrow-right" onClick={(event) => navigate(event, 'projects')}>
              View projects
            </ButtonLink>
            <DownloadCvButton />
            <ButtonLink href="#contact" variant="ghost" onClick={(event) => navigate(event, 'contact')}>
              Contact me
            </ButtonLink>
          </Reveal>

          <Reveal delay={400}>
            <SocialLinks />
          </Reveal>
        </div>

        <Reveal delay={200} className={styles.visual}>
          <Portrait />
        </Reveal>
      </div>

      <Reveal delay={480}>
        <dl className={styles.stats}>
          {profile.stats.map((stat) => (
            <div key={stat.label} className={styles.stat}>
              <dt>{stat.label}</dt>
              <dd>{stat.value}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  )
}
