import { getJSON } from './apiClient';
export async function lookupISBN(input) {
  const isbn = input.replace(/[\s-]/g, '').toUpperCase();
  if (!/^(?:[0-9]{9}[0-9X]|[0-9]{13})$/.test(isbn)) throw new Error('Enter a 10- or 13-character ISBN.');
  const key = `ISBN:${isbn}`;
  const result = await getJSON(`https://openlibrary.org/api/books?bibkeys=${key}&format=json&jscmd=data`);
  const book = result[key];
  if (!book) throw new Error('No book found. You can enter the details manually.');
  return { title: book.title || '', author: book.authors?.map(author => author.name).join(', ') || '', category: book.subjects?.[0]?.name || '', coverImage: book.cover?.medium || '' };
}
export async function fetchWorkDetails(workId, signal, snapshot) {
  if (!/^OL[0-9]+W$/.test(workId)) throw new Error('Invalid Open Library book ID.');
  const data = await getJSON(`https://openlibrary.org/works/${workId}.json`, signal);
  const description = typeof data.description === 'string' ? data.description : data.description?.value;
  return { ...snapshot, id: `/works/${workId}`, title: data.title || snapshot?.title || 'Untitled', author: snapshot?.author || 'See Open Library for authors', category: snapshot?.category || data.subjects?.[0] || 'General', coverImage: data.covers?.[0] > 0 ? `https://covers.openlibrary.org/b/id/${data.covers[0]}-M.jpg` : snapshot?.coverImage || '/favicon.svg', description: description || 'No description available.', isFromApi: true, link: `https://openlibrary.org/works/${workId}` };
}
