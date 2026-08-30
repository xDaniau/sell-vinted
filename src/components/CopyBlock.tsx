import { useEffect, useState } from 'react'

interface CopyBlockProps {
  label: string
  value: string
  placeholder: string
  multiline?: boolean
}

export function CopyBlock({ label, value, placeholder, multiline = false }: CopyBlockProps) {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const timer = window.setTimeout(() => setCopied(false), 1800)
    return () => window.clearTimeout(timer)
  }, [copied])

  async function copy() {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section className="copyblock">
      <header className="copyblock__head">
        <h3>{label}</h3>
        <button type="button" className="copyblock__button" onClick={copy} disabled={!value}>
          {copied ? 'Copié ✓' : 'Copier'}
        </button>
      </header>
      <div className={`copyblock__value${multiline ? ' copyblock__value--long' : ''}${value ? '' : ' copyblock__value--empty'}`}>
        {value || placeholder}
      </div>
    </section>
  )
}
