import { socials } from '../../data/portfolio'
import { cx } from '../../utils/classNames'
import { Icon } from './Icon'
import styles from './SocialLinks.module.css'

/** Row of round icon links built from `socials` in the data file. */
export function SocialLinks({ className }: { className?: string }) {
  return (
    <ul className={cx(styles.list, className)} aria-label="Social links">
      {socials.map((social) => {
        const isExternal = social.url.startsWith('http')
        return (
          <li key={social.label}>
            <a
              className={styles.link}
              href={social.url}
              aria-label={social.label}
              title={social.label}
              {...(isExternal && { target: '_blank', rel: 'noopener noreferrer' })}
            >
              <Icon name={social.icon} size={18} />
            </a>
          </li>
        )
      })}
    </ul>
  )
}
