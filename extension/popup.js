import { fillVintedForm } from './fill.js'

const titleEl = document.getElementById('title')
const fieldsEl = document.getElementById('fields')
const fillButton = document.getElementById('fill')
const statusEl = document.getElementById('status')

function setStatus(message, isError) {
  statusEl.textContent = message
  statusEl.dataset.error = String(Boolean(isError))
}

function render(listing) {
  if (!listing || !listing.title) {
    setStatus("Ouvre le générateur et prépare une annonce d'abord.", true)
    return
  }
  titleEl.textContent = listing.title
  const rows = [
    ['Prix', listing.price ? `${listing.price} €` : '—'],
    ['Marque', listing.brand || '—'],
    ['Taille', listing.size || '—'],
    ['État', listing.condition || '—'],
    ['Catégorie', listing.category || '—'],
  ]
  fieldsEl.replaceChildren(
    ...rows.flatMap(([label, value]) => {
      const dt = document.createElement('dt')
      dt.textContent = label
      const dd = document.createElement('dd')
      dd.textContent = value
      dd.title = value
      return [dt, dd]
    })
  )
  fillButton.disabled = false
}

const { listing } = await chrome.storage.local.get('listing')
render(listing)

fillButton.addEventListener('click', async () => {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true })
  if (!tab || !tab.url || !tab.url.startsWith('https://www.vinted.fr/')) {
    setStatus('Ouvre la page de mise en vente Vinted, puis réessaie.', true)
    return
  }
  const [result] = await chrome.scripting.executeScript({
    target: { tabId: tab.id },
    func: fillVintedForm,
    args: [listing],
  })
  const { filled, skipped } = result.result
  if (filled.length === 0) {
    setStatus("Aucun champ reconnu sur cette page. Utilise le collage manuel dans l'app.", true)
    return
  }
  setStatus(
    skipped.length > 0
      ? `Rempli : ${filled.join(', ')}. À faire à la main : ${skipped.join(', ')}.`
      : `Rempli : ${filled.join(', ')}.`,
    false
  )
})
