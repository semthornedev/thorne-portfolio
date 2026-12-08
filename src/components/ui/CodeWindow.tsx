import type { ReactNode } from 'react'
import { Icon } from './Icon'
import styles from './CodeWindow.module.css'

// Tiny highlighter for the object-literal snippet in the data file:
// strings, object keys, a few keywords and punctuation.
const TOKEN_PATTERN = /("(?:[^"\\]|\\.)*")|\b(const|let|var|true|false|null)\b|([A-Za-z_$][\w$]*)(?=\s*:)|([{}[\](),;:=])/g

/** Spaces per indent level in the snippet. */
const INDENT_SIZE = 2

function highlightLine(line: string): ReactNode[] {
  const parts: ReactNode[] = []
  let lastIndex = 0

  for (const match of line.matchAll(TOKEN_PATTERN)) {
    const index = match.index ?? 0
    if (index > lastIndex) parts.push(line.slice(lastIndex, index))

    const [text, string, keyword, key] = match
    const className = string ? styles.string : keyword ? styles.keyword : key ? styles.key : styles.punct
    parts.push(
      <span key={index} className={className}>
        {text}
      </span>,
    )
    lastIndex = index + text.length
  }

  if (lastIndex < line.length) parts.push(line.slice(lastIndex))
  return parts
}

/**
 * Splits leading spaces into indent levels. Each level is drawn at a fixed width with a
 * guide line, so indentation stays even in a proportional font like Space Grotesk.
 */
function splitIndent(line: string): { levels: number; text: string } {
  const spaces = line.length - line.trimStart().length
  const levels = Math.floor(spaces / INDENT_SIZE)
  return { levels, text: line.slice(levels * INDENT_SIZE) }
}

interface CodeWindowProps {
  fileName: string
  code: string
}

export function CodeWindow({ fileName, code }: CodeWindowProps) {
  const lines = code.split('\n')

  return (
    <figure className={styles.window}>
      <figcaption className={styles.bar}>
        <span className={styles.dots} aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
        <span className={styles.tab}>
          <span className={styles.fileIcon} aria-hidden="true">
            TS
          </span>
          {fileName}
        </span>
      </figcaption>

      {/* Focusable so keyboard users can scroll it if it ever overflows. */}
      <pre className={styles.code} tabIndex={0} aria-label={`Code: ${fileName}`}>
        <code>
          {lines.map((line, index) => {
            const { levels, text } = splitIndent(line)
            return (
              <span key={index} className={styles.line}>
                <span className={styles.lineNumber} aria-hidden="true">
                  {index + 1}
                </span>
                <span className={styles.content}>
                  {Array.from({ length: levels }, (_, level) => (
                    <span key={level} className={styles.indent}>
                      {' '.repeat(INDENT_SIZE)}
                    </span>
                  ))}
                  <span className={styles.text}>{highlightLine(text)}</span>
                </span>
              </span>
            )
          })}
        </code>
      </pre>

      <div className={styles.status} aria-hidden="true">
        <span className={styles.statusOk}>
          <Icon name="check" size={13} />
          No problems
        </span>
        <span>TypeScript</span>
        <span>UTF-8</span>
        <span className={styles.statusEnd}>{lines.length} lines</span>
      </div>
    </figure>
  )
}
