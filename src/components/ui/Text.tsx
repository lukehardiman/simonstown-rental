import { Fragment } from 'react'

/**
 * Helpers for plain-text CMS fields (text / textarea), so editors can add
 * line breaks and paragraphs without needing a rich-text editor.
 */

/** Renders each line of a text field on its own line. */
export function Lines({ text }: { text?: string | null }) {
  if (!text) return null
  const lines = text.split('\n')
  return (
    <>
      {lines.map((line, i) => (
        <Fragment key={i}>
          {line}
          {i < lines.length - 1 && <br />}
        </Fragment>
      ))}
    </>
  )
}

/** Renders a textarea as paragraphs — a blank line starts a new paragraph. */
export function Paragraphs({ text, className }: { text?: string | null; className?: string }) {
  if (!text) return null
  return (
    <>
      {text
        .split(/\n\s*\n/)
        .map((p) => p.trim())
        .filter(Boolean)
        .map((p, i) => (
          <p key={i} className={className}>
            <Lines text={p} />
          </p>
        ))}
    </>
  )
}
