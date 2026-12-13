import { beforeEach, expect, jest, test } from '@jest/globals';
import { lookupISBN, fetchWorkDetails } from './bookLookup';
beforeEach(() => { global.fetch = jest.fn(); });
test('maps ISBN results into form fields', async () => { global.fetch.mockResolvedValue({ ok: true, json: async () => ({ 'ISBN:9780140328721': { title: 'Matilda', authors: [{ name: 'Roald Dahl' }] } }) }); await expect(lookupISBN('978-0140328721')).resolves.toMatchObject({ title: 'Matilda', author: 'Roald Dahl' }); });
test('rejects invalid ISBN before fetching', async () => { await expect(lookupISBN('bad')).rejects.toThrow('ISBN'); expect(global.fetch).not.toHaveBeenCalled(); });
test('handles missing ISBN', async () => { global.fetch.mockResolvedValue({ ok: true, json: async () => ({}) }); await expect(lookupISBN('9780140328721')).rejects.toThrow('No book found'); });
test('loads work details', async () => { global.fetch.mockResolvedValue({ ok: true, json: async () => ({ title: 'A Book', description: { value: 'Summary' } }) }); await expect(fetchWorkDetails('OL123W', undefined, { author: 'Reader' })).resolves.toMatchObject({ id: '/works/OL123W', title: 'A Book', description: 'Summary', author: 'Reader' }); });
