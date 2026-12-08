import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'
import type { IconName } from '../../types/portfolio'
import { cx } from '../../utils/classNames'
import styles from './Button.module.css'
import { Icon } from './Icon'

type Variant = 'primary' | 'secondary' | 'ghost'

interface SharedProps {
  variant?: Variant
  /** Icon shown after the label; it nudges forward on hover. */
  icon?: IconName
  size?: 'md' | 'sm'
  children: ReactNode
}

function Content({ icon, children }: Pick<SharedProps, 'icon' | 'children'>) {
  return (
    <>
      <span>{children}</span>
      {icon && <Icon name={icon} size={16} className={styles.icon} data-icon={icon} />}
    </>
  )
}

/** A link styled as a button. */
export function ButtonLink({
  variant = 'primary',
  size = 'md',
  icon,
  className,
  children,
  ...rest
}: SharedProps & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a className={cx(styles.button, styles[variant], styles[size], className)} {...rest}>
      <Content icon={icon}>{children}</Content>
    </a>
  )
}

export function Button({
  variant = 'primary',
  size = 'md',
  icon,
  className,
  children,
  type = 'button',
  ...rest
}: SharedProps & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button type={type} className={cx(styles.button, styles[variant], styles[size], className)} {...rest}>
      <Content icon={icon}>{children}</Content>
    </button>
  )
}
