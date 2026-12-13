const KEY = 'bookverse_online_details';
export function getOnlineCache() {
  try { const list = JSON.parse(localStorage.getItem(KEY)); return Array.isArray(list) ? list : []; } catch { return []; }
}
export function rememberOnlineBook(book) {
  try {
    const list = getOnlineCache().filter(item => item.id !== book.id);
    localStorage.setItem(KEY, JSON.stringify([...list, book]));
  } catch { /* The live details request still works without storage. */ }
}
export function bookPath(id) { return typeof id === 'string' && id.startsWith('/works/') ? `/books/online/${id.split('/').pop()}` : `/books/${id}`; }
