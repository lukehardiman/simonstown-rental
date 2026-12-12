'use client'

export function WhatsAppButton({
  number,
  message,
  className,
  children,
}: {
  number: string
  /** Pre-filled opening message (Site Settings → Contact). */
  message?: string | null
  className?: string
  children: React.ReactNode
}) {
  function handleClick() {
    // wa.me needs digits only — tolerate "+27 82 123 4567" style entries.
    const digits = number.replace(/\D/g, '')
    const query = message ? `?text=${encodeURIComponent(message)}` : ''
    window.open(`https://wa.me/${digits}${query}`, '_blank', 'noopener')
  }

  return (
    <button type="button" onClick={handleClick} className={className}>
      {children}
    </button>
  )
}
