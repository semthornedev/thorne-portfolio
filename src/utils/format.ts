/** 1 → "01" */
export function padIndex(value: number): string {
  return String(value).padStart(2, '0')
}

/** "Sem Thorne" → "ST" */
export function getInitials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase() ?? '')
    .join('')
}

/**
 * Splits "Feature name: explanation" into its two parts so the title can be emphasised.
 * Strings without a colon are returned as plain text.
 */
export function splitHighlight(text: string): { title?: string; body: string } {
  const separator = text.indexOf(': ')
  if (separator === -1 || separator > 60) return { body: text }
  return { title: text.slice(0, separator), body: text.slice(separator + 2) }
}
