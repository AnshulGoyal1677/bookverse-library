const WISHLIST_KEY = 'bookverse_wishlist';
function currentEmail() {
  try { return JSON.parse(localStorage.getItem('bookverse_session'))?.email || null; } catch { return null; }
}
function key(email) { return email ? `${WISHLIST_KEY}_${email}` : WISHLIST_KEY; }
export function getWishlist(email = currentEmail()) {
  try { const ids = JSON.parse(localStorage.getItem(key(email))); return Array.isArray(ids) ? ids : []; } catch { return []; }
}
export function saveWishlist(ids, email = currentEmail()) {
  try { localStorage.setItem(key(email), JSON.stringify(ids)); } catch { /* Storage unavailable. */ }
}
