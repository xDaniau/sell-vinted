const LISTING_KEY = 'vinted-annonces:listing'

function sync() {
  const raw = window.localStorage.getItem(LISTING_KEY)
  if (!raw) return
  try {
    chrome.storage.local.set({ listing: JSON.parse(raw) })
  } catch {
    // brouillon illisible, on garde la dernière annonce connue
  }
}

sync()
window.setInterval(sync, 1500)
window.addEventListener('beforeunload', sync)
