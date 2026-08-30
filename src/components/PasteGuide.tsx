import { useState } from 'react'

export interface PasteStep {
  label: string
  value: string
  hint?: string
}

interface PasteGuideProps {
  steps: PasteStep[]
  onClose: () => void
}

export function PasteGuide({ steps, onClose }: PasteGuideProps) {
  const [index, setIndex] = useState(0)
  const [copied, setCopied] = useState(false)
  const step = steps[index]
  const last = index === steps.length - 1

  async function copyStep() {
    try {
      await navigator.clipboard.writeText(step.value)
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }

  async function copyAndNext() {
    await copyStep()
    if (last) {
      onClose()
      return
    }
    setIndex(index + 1)
    setCopied(false)
  }

  return (
    <section className="paste-guide" aria-label="Collage dans Vinted">
      <header className="paste-guide__head">
        <p className="paste-guide__step">
          Étape {index + 1} / {steps.length}
        </p>
        <button type="button" className="paste-guide__close" onClick={onClose} aria-label="Fermer le collage">
          ✕
        </button>
      </header>

      <h3>{step.label}</h3>
      {step.hint ? <p className="paste-guide__hint">{step.hint}</p> : null}
      <pre className="paste-guide__value">{step.value}</pre>

      <div className="paste-guide__actions">
        <button type="button" className="primary" onClick={copyAndNext}>
          {last ? 'Copier et terminer' : 'Copier et champ suivant'}
        </button>
        <button type="button" className="ghost" onClick={copyStep}>
          {copied ? 'Copié ✓' : 'Copier à nouveau'}
        </button>
      </div>

      <p className="paste-guide__tip">
        Colle dans l’onglet Vinted (Ctrl + V), puis reviens ici pour le champ suivant.
      </p>
    </section>
  )
}
