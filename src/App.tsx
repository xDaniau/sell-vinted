import { useEffect, useMemo, useRef, useState } from 'react'
import './App.css'
import { CopyBlock } from './components/CopyBlock'
import { PasteGuide, type PasteStep } from './components/PasteGuide'
import { PhotoDropzone, type Photo } from './components/PhotoDropzone'
import { COLORS, CONDITIONS, POPULAR_BRANDS, SIZES } from './lib/data'
import { EMPTY_INPUT, buildListing, getCondition, type ItemInput } from './lib/listing'

const VINTED_NEW_ITEM = 'https://www.vinted.fr/items/new'

const DRAFT_KEY = 'vinted-annonces:draft'
const LISTING_KEY = 'vinted-annonces:listing'

function loadDraft(): ItemInput {
  try {
    const raw = window.localStorage.getItem(DRAFT_KEY)
    if (!raw) return EMPTY_INPUT
    return { ...EMPTY_INPUT, ...(JSON.parse(raw) as Partial<ItemInput>) }
  } catch {
    return EMPTY_INPUT
  }
}

export default function App() {
  const [input, setInput] = useState<ItemInput>(loadDraft)
  const [photos, setPhotos] = useState<Photo[]>([])
  const [copiedAll, setCopiedAll] = useState(false)
  const [pasting, setPasting] = useState(false)

  useEffect(() => {
    window.localStorage.setItem(DRAFT_KEY, JSON.stringify(input))
  }, [input])

  const photosRef = useRef<Photo[]>([])
  useEffect(() => {
    photosRef.current = photos
  }, [photos])
  useEffect(() => {
    return () => photosRef.current.forEach((photo) => URL.revokeObjectURL(photo.url))
  }, [])

  useEffect(() => {
    if (!copiedAll) return
    const timer = window.setTimeout(() => setCopiedAll(false), 1800)
    return () => window.clearTimeout(timer)
  }, [copiedAll])

  const listing = useMemo(() => buildListing(input), [input])

  useEffect(() => {
    window.localStorage.setItem(
      LISTING_KEY,
      JSON.stringify({
        title: listing.title,
        description: listing.description,
        price: listing.price.replace(' €', '').replace(',', '.'),
        brand: input.brand.trim(),
        size: input.size.trim(),
        condition: getCondition(input.condition).label,
        category: listing.category,
      })
    )
  }, [input.brand, input.condition, input.size, listing])

  const ready = Boolean(listing.title && listing.price && photos.length > 0)

  const pasteSteps = useMemo<PasteStep[]>(
    () =>
      [
        { label: 'Titre', value: listing.title },
        { label: 'Description', value: listing.description },
        { label: 'Marque', value: input.brand.trim() },
        { label: 'Taille', value: input.size.trim() },
        { label: 'État', value: getCondition(input.condition).label },
        { label: 'Catégorie', value: listing.category, hint: 'Chemin à sélectionner dans le menu Vinted.' },
        { label: 'Prix', value: listing.price.replace(' €', '') },
      ].filter((step) => step.value),
    [input.brand, input.condition, input.size, listing]
  )

  function update<K extends keyof ItemInput>(key: K, value: ItemInput[K]) {
    setInput((current) => ({ ...current, [key]: value }))
  }

  function addPhotos(files: FileList | File[]) {
    const images = Array.from(files).filter((file) => file.type.startsWith('image/'))
    setPhotos((current) => [
      ...current,
      ...images.map((file) => ({
        id: `${file.name}-${file.lastModified}-${Math.random().toString(36).slice(2, 8)}`,
        name: file.name,
        url: URL.createObjectURL(file),
      })),
    ])
  }

  function removePhoto(id: string) {
    setPhotos((current) => {
      const target = current.find((photo) => photo.id === id)
      if (target) URL.revokeObjectURL(target.url)
      return current.filter((photo) => photo.id !== id)
    })
  }

  function movePhoto(id: string, direction: -1 | 1) {
    setPhotos((current) => {
      const index = current.findIndex((photo) => photo.id === id)
      const next = index + direction
      if (index < 0 || next < 0 || next >= current.length) return current
      const copy = [...current]
      const [moved] = copy.splice(index, 1)
      copy.splice(next, 0, moved)
      return copy
    })
  }

  async function copyEverything() {
    const payload = [
      `Titre : ${listing.title}`,
      `Catégorie : ${listing.category}`,
      `Prix : ${listing.price}`,
      '',
      listing.description,
    ].join('\n')
    try {
      await navigator.clipboard.writeText(payload)
      setCopiedAll(true)
    } catch {
      setCopiedAll(false)
    }
  }

  async function openVinted() {
    window.open(VINTED_NEW_ITEM, '_blank', 'noopener')
    try {
      await navigator.clipboard.writeText(pasteSteps[0]?.value ?? '')
    } catch {
      // le premier champ reste copiable depuis le guide
    }
    setPasting(true)
  }

  function reset() {
    setPasting(false)
    photos.forEach((photo) => URL.revokeObjectURL(photo.url))
    setPhotos([])
    setInput(EMPTY_INPUT)
  }

  return (
    <div className="page">
      <header className="masthead">
        <div>
          <p className="masthead__kicker">Générateur d’annonces</p>
          <h1>Prêt à poster sur Vinted</h1>
          <p className="masthead__sub">
            Ajoute les photos et les infos de l’article : le titre, la description, les hashtags et la catégorie
            sont écrits pour toi. Rien ne sort de ton navigateur.
          </p>
        </div>
        <button type="button" className="ghost" onClick={reset}>
          Nouvel article
        </button>
      </header>

      <main className="layout">
        <form className="panel" onSubmit={(event) => event.preventDefault()}>
          <h2 className="panel__title">1. L’article</h2>

          <PhotoDropzone photos={photos} onAdd={addPhotos} onRemove={removePhoto} onMove={movePhoto} />

          <div className="field">
            <label htmlFor="article">Type d’article</label>
            <input
              id="article"
              placeholder="veste en jean, robe longue, sneakers…"
              value={input.article}
              onChange={(event) => update('article', event.target.value)}
            />
            <p className="field__hint">Sert à deviner la catégorie Vinted et les mesures à indiquer.</p>
          </div>

          <div className="grid-2">
            <div className="field">
              <label htmlFor="brand">Marque</label>
              <input
                id="brand"
                list="brands"
                placeholder="Levi’s"
                value={input.brand}
                onChange={(event) => update('brand', event.target.value)}
              />
              <datalist id="brands">
                {POPULAR_BRANDS.map((brand) => (
                  <option key={brand} value={brand} />
                ))}
              </datalist>
            </div>

            <div className="field">
              <label htmlFor="size">Taille</label>
              <input
                id="size"
                list="sizes"
                placeholder="M"
                value={input.size}
                onChange={(event) => update('size', event.target.value)}
              />
              <datalist id="sizes">
                {SIZES.map((size) => (
                  <option key={size} value={size} />
                ))}
              </datalist>
            </div>
          </div>

          <div className="grid-2">
            <div className="field">
              <label htmlFor="price">Prix demandé (€)</label>
              <input
                id="price"
                inputMode="decimal"
                placeholder="25"
                value={input.price}
                onChange={(event) => update('price', event.target.value)}
              />
            </div>

            <div className="field">
              <label htmlFor="color">Couleur</label>
              <input
                id="color"
                list="colors"
                placeholder="Bleu marine"
                value={input.color}
                onChange={(event) => update('color', event.target.value)}
              />
              <datalist id="colors">
                {COLORS.map((color) => (
                  <option key={color} value={color} />
                ))}
              </datalist>
            </div>
          </div>

          <fieldset className="field field--conditions">
            <legend>État</legend>
            <div className="conditions">
              {CONDITIONS.map((condition) => (
                <label
                  key={condition.id}
                  className={`condition${input.condition === condition.id ? ' condition--on' : ''}`}
                >
                  <input
                    type="radio"
                    name="condition"
                    value={condition.id}
                    checked={input.condition === condition.id}
                    onChange={() => update('condition', condition.id)}
                  />
                  <span className="condition__label">{condition.label}</span>
                  <span className="condition__blurb">{condition.blurb}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <h2 className="panel__title">2. Les détails (optionnel)</h2>

          <div className="field">
            <label htmlFor="material">Matière</label>
            <input
              id="material"
              placeholder="100 % coton"
              value={input.material}
              onChange={(event) => update('material', event.target.value)}
            />
          </div>

          <div className="field">
            <label htmlFor="notes">Défauts, mesures, particularités</label>
            <textarea
              id="notes"
              rows={3}
              placeholder="Petite tache au poignet gauche, visible photo 3."
              value={input.notes}
              onChange={(event) => update('notes', event.target.value)}
            />
          </div>

          <div className="switches">
            <label className="switch">
              <input
                type="checkbox"
                checked={input.negotiable}
                onChange={(event) => update('negotiable', event.target.checked)}
              />
              Prix négociable
            </label>
            <label className="switch">
              <input
                type="checkbox"
                checked={input.bundleDiscount}
                onChange={(event) => update('bundleDiscount', event.target.checked)}
              />
              Réduction sur les lots
            </label>
          </div>
        </form>

        <aside className="panel panel--preview">
          <div className="label-card">
            <div className="label-card__head">
              <span className="label-card__brand">{input.brand.trim() || 'Ton dressing'}</span>
              <span className="label-card__size">{input.size.trim() || '—'}</span>
            </div>
            <div className="label-card__photo">
              {photos[0] ? (
                <img src={photos[0].url} alt="Photo de couverture" />
              ) : (
                <p>Ajoute une photo pour voir l’aperçu de l’annonce.</p>
              )}
            </div>
            <div className="label-card__foot">
              <span>{listing.price || '— €'}</span>
              <span>{photos.length} photo{photos.length > 1 ? 's' : ''}</span>
            </div>
          </div>

          <CopyBlock label="Titre" value={listing.title} placeholder="Renseigne la marque et le type d’article." />
          <CopyBlock label="Catégorie suggérée" value={listing.category} placeholder="—" />
          <CopyBlock label="Description" value={listing.description} placeholder="—" multiline />
          <CopyBlock label="Hashtags" value={listing.hashtags.join(' ')} placeholder="—" />

          <p className="price-hint">{listing.priceHint}</p>

          <div className="actions">
            <button type="button" className="primary" onClick={copyEverything} disabled={!listing.title}>
              {copiedAll ? 'Annonce copiée ✓' : 'Copier toute l’annonce'}
            </button>
            <button type="button" className="ghost" onClick={openVinted} disabled={pasteSteps.length === 0}>
              Ouvrir Vinted et coller
            </button>
          </div>

          {pasting && pasteSteps.length > 0 ? (
            <PasteGuide steps={pasteSteps} onClose={() => setPasting(false)} />
          ) : null}

          <p className={`checklist${ready ? ' checklist--ok' : ''}`}>
            {ready
              ? 'Tout est prêt : copie l’annonce, puis colle-la dans Vinted.'
              : 'Il manque encore une photo, le type d’article ou le prix.'}
          </p>
        </aside>
      </main>
    </div>
  )
}
