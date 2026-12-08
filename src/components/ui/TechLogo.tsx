import type { TechIconName } from '../../types/portfolio'
import { TECH_LOGOS } from './techLogos'

interface TechLogoProps {
  name: TechIconName
  size?: number
  className?: string
}

/** A brand logo in its own colour. Decorative: label it on the surrounding element if needed. */
export function TechLogo({ name, size = 20, className }: TechLogoProps) {
  const logo = TECH_LOGOS[name]

  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={logo.color}
      aria-hidden="true"
      focusable="false"
    >
      {logo.cutout && <rect x="1.5" y="1.5" width="21" height="21" fill={logo.cutout} />}
      <path d={logo.path} />
    </svg>
  )
}
