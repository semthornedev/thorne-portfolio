import { useSmoothScroll } from '../../context/SmoothScroll'
import { profile } from '../../data/portfolio'
import { Icon } from '../ui/Icon'
import { SocialLinks } from '../ui/SocialLinks'
import styles from './Footer.module.css'

export function Footer() {
  const { scrollTo } = useSmoothScroll()
  const year = new Date().getFullYear()

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <p className={styles.name}>{profile.name}</p>
          <p className={styles.copy}>
            © {year} · {profile.role} · {profile.location}
          </p>
        </div>
        <SocialLinks />
        <button type="button" className={styles.top} onClick={() => scrollTo('home')}>
          Back to top
          <Icon name="arrow-up" size={16} />
        </button>
      </div>
    </footer>
  )
}
