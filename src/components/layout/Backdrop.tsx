import styles from './Backdrop.module.css'

/** Fixed decorative background: a faint tech grid with two soft colour glows. Pure CSS, no animation. */
export function Backdrop() {
  return (
    <div className={styles.backdrop} aria-hidden="true">
      <div className={styles.grid} />
      <div className={styles.glow} />
    </div>
  )
}
