import {
  CATEGORY_RULES,
  CONDITIONS,
  FALLBACK_CATEGORY,
  type CategoryRule,
  type ConditionId,
} from './data'

export interface ItemInput {
  /** Type d'article, ex. « veste en jean » */
  article: string
  brand: string
  size: string
  condition: ConditionId
  /** Prix de vente souhaité, en euros */
  price: string
  color: string
  material: string
  /** Défauts, particularités, mesures… */
  notes: string
  bundleDiscount: boolean
  negotiable: boolean
}

export interface Listing {
  title: string
  description: string
  hashtags: string[]
  category: string
  price: string
  priceHint: string
  measurements: string[]
}

export const EMPTY_INPUT: ItemInput = {
  article: '',
  brand: '',
  size: '',
  condition: 'tres-bon',
  price: '',
  color: '',
  material: '',
  notes: '',
  bundleDiscount: true,
  negotiable: true,
}

const MAX_TITLE_LENGTH = 80

function normalize(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
}

export function findCategory(article: string): CategoryRule {
  const haystack = normalize(article)
  return (
    CATEGORY_RULES.find((rule) => rule.keywords.some((keyword) => haystack.includes(normalize(keyword)))) ??
    FALLBACK_CATEGORY
  )
}

export function getCondition(id: ConditionId) {
  return CONDITIONS.find((condition) => condition.id === id) ?? CONDITIONS[2]
}

function capitalize(value: string): string {
  const trimmed = value.trim()
  if (!trimmed) return ''
  return trimmed[0].toUpperCase() + trimmed.slice(1)
}

function toHashtag(value: string): string {
  const slug = normalize(value)
    .replace(/[^a-z0-9]+/g, '')
    .slice(0, 24)
  return slug ? `#${slug}` : ''
}

export function buildTitle(input: ItemInput): string {
  const parts = [input.brand.trim(), capitalize(input.article), input.color.trim().toLowerCase()]
    .filter(Boolean)
    .join(' ')
  const withSize = input.size.trim() ? `${parts} taille ${input.size.trim()}` : parts
  const title = withSize.replace(/\s+/g, ' ').trim()
  return title.length > MAX_TITLE_LENGTH ? `${title.slice(0, MAX_TITLE_LENGTH - 1).trimEnd()}…` : title
}

export function buildHashtags(input: ItemInput): string[] {
  const category = findCategory(input.article)
  const condition = getCondition(input.condition)
  const candidates = [
    input.brand,
    input.article,
    input.color,
    input.material,
    ...category.tags,
    condition.id.startsWith('neuf') ? 'neuf' : 'secondemain',
    'vinted',
  ]
  const seen = new Set<string>()
  const hashtags: string[] = []
  for (const candidate of candidates) {
    const tag = toHashtag(candidate)
    if (tag && tag.length > 2 && !seen.has(tag)) {
      seen.add(tag)
      hashtags.push(tag)
    }
  }
  return hashtags.slice(0, 8)
}

export function parsePrice(value: string): number | null {
  const price = Number.parseFloat(value.replace(',', '.').trim())
  return Number.isFinite(price) && price > 0 ? price : null
}

export function formatPrice(price: number): string {
  const rounded = Math.round(price * 100) / 100
  return `${rounded.toFixed(Number.isInteger(rounded) ? 0 : 2).replace('.', ',')} €`
}

export function buildPriceHint(input: ItemInput): string {
  const price = parsePrice(input.price)
  if (price === null) {
    return "Indique un prix pour obtenir une fourchette de négociation."
  }
  const condition = getCondition(input.condition)
  const floor = Math.max(1, price * (0.6 + 0.25 * condition.factor))
  const shipping = price < 15 ? 'Mondial Relay en petit colis' : 'Mondial Relay ou point relais standard'
  return `Plancher conseillé ${formatPrice(floor)} (état « ${condition.label} »). Départ ${shipping}.`
}

export function buildDescription(input: ItemInput): string {
  const condition = getCondition(input.condition)
  const category = findCategory(input.article)
  const article = capitalize(input.article) || 'Article'

  const intro = [
    `${article}${input.brand.trim() ? ` ${input.brand.trim()}` : ''}`,
    input.color.trim() ? `coloris ${input.color.trim().toLowerCase()}` : '',
    input.size.trim() ? `taille ${input.size.trim()}` : '',
  ]
    .filter(Boolean)
    .join(', ')

  const details = [
    input.brand.trim() && `• Marque : ${input.brand.trim()}`,
    input.size.trim() && `• Taille : ${input.size.trim()}`,
    `• État : ${condition.label} — ${condition.blurb}`,
    input.color.trim() && `• Couleur : ${input.color.trim()}`,
    input.material.trim() && `• Matière : ${input.material.trim()}`,
  ].filter(Boolean)

  const notes = input.notes.trim() ? `\n\nÀ savoir : ${input.notes.trim()}` : ''

  const shipping = [
    input.negotiable ? 'Prix négociable via une offre raisonnable.' : 'Prix ferme, merci de votre compréhension.',
    input.bundleDiscount ? 'Réduction sur les lots, regarde mon dressing 👀' : '',
    'Envoi rapide sous 24 h, article soigneusement emballé.',
  ].filter(Boolean)

  return [
    intro,
    '',
    details.join('\n'),
    notes.trim() ? notes.trim() : '',
    '',
    `Mesures sur demande (${category.measurements.join(', ').toLowerCase()}).`,
    '',
    shipping.join('\n'),
    '',
    buildHashtags(input).join(' '),
  ]
    .filter((block, index, blocks) => !(block === '' && blocks[index - 1] === ''))
    .join('\n')
    .trim()
}

export function buildListing(input: ItemInput): Listing {
  const category = findCategory(input.article)
  const price = parsePrice(input.price)
  return {
    title: buildTitle(input),
    description: buildDescription(input),
    hashtags: buildHashtags(input),
    category: category.path,
    price: price === null ? '' : formatPrice(price),
    priceHint: buildPriceHint(input),
    measurements: category.measurements,
  }
}
