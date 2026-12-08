import { useTheme } from '../../hooks/useTheme'
import { Icon } from './Icon'
import styles from './ThemeToggle.module.css'

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  const label = `Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`

  return (
    <button type="button" className={styles.toggle} onClick={toggleTheme} aria-label={label} title={label}>
      <span className={styles.icons} data-theme={theme}>
        <Icon name="sun" size={18} className={styles.sun} />
        <Icon name="moon" size={18} className={styles.moon} />
      </span>
    </button>
  )
}
