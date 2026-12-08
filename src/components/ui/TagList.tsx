import { cx } from '../../utils/classNames'
import styles from './TagList.module.css'

interface TagListProps {
  items: string[]
  /** Show at most this many tags, followed by a "+N" counter. */
  max?: number
  label?: string
  className?: string
}

export function TagList({ items, max, label = 'Technologies', className }: TagListProps) {
  const visible = max ? items.slice(0, max) : items
  const hidden = items.length - visible.length

  return (
    <ul className={cx(styles.list, className)} aria-label={label}>
      {visible.map((item) => (
        <li key={item} className={styles.tag}>
          {item}
        </li>
      ))}
      {hidden > 0 && (
        <li className={cx(styles.tag, styles.more)}>
          <span aria-hidden="true">+{hidden}</span>
          <span className="sr-only">and {hidden} more</span>
        </li>
      )}
    </ul>
  )
}
