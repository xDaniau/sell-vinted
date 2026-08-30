/**
 * Exécuté dans l'onglet Vinted via chrome.scripting : remplit le formulaire
 * de mise en vente à partir de l'annonce préparée dans le générateur.
 */
export function fillVintedForm(listing) {
  const filled = []
  const skipped = []

  function setNativeValue(element, value) {
    const prototype = element instanceof HTMLTextAreaElement ? HTMLTextAreaElement : HTMLInputElement
    const setter = Object.getOwnPropertyDescriptor(prototype.prototype, 'value').set
    setter.call(element, value)
    element.dispatchEvent(new Event('input', { bubbles: true }))
    element.dispatchEvent(new Event('change', { bubbles: true }))
  }

  function describe(element) {
    const label = element.labels && element.labels[0] ? element.labels[0].textContent : ''
    return [
      element.getAttribute('data-testid'),
      element.id,
      element.name,
      element.getAttribute('aria-label'),
      element.placeholder,
      label,
    ]
      .filter(Boolean)
      .join(' ')
      .toLowerCase()
  }

  function findField(patterns, textareaOnly) {
    const candidates = Array.from(
      document.querySelectorAll('input:not([type=hidden]):not([type=file]), textarea')
    ).filter((element) => !element.disabled && element.offsetParent !== null)
    return candidates.find((element) => {
      if (textareaOnly && !(element instanceof HTMLTextAreaElement)) return false
      const haystack = describe(element)
      return patterns.some((pattern) => haystack.includes(pattern))
    })
  }

  function fill(name, patterns, value, textareaOnly) {
    if (!value) return
    const field = findField(patterns, textareaOnly)
    if (!field) {
      skipped.push(name)
      return
    }
    field.focus()
    setNativeValue(field, value)
    filled.push(name)
  }

  fill('Titre', ['title', 'titre'], listing.title)
  fill('Description', ['description', 'décris', 'decris'], listing.description, true)
  fill('Prix', ['price', 'prix'], listing.price)
  fill('Marque', ['brand', 'marque'], listing.brand)
  fill('Taille', ['size', 'taille'], listing.size)
  fill('État', ['status', 'condition', 'état', 'etat'], listing.condition)

  return { filled, skipped }
}
