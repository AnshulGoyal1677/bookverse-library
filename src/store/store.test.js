import { beforeEach, expect, test } from '@jest/globals';
import { createUserStore } from './store';
import { addToWishlist } from './wishlistSlice';
beforeEach(() => localStorage.clear());
test('keeps guest and account wishlists separate', () => { const guest = createUserStore(); guest.dispatch(addToWishlist(1)); const account = createUserStore('reader@example.com'); expect(account.getState().wishlist.ids).toEqual([]); account.dispatch(addToWishlist(2)); expect(createUserStore().getState().wishlist.ids).toEqual([1]); expect(createUserStore('reader@example.com').getState().wishlist.ids).toEqual([2]); });
test('prevents duplicates', () => { const store = createUserStore(); store.dispatch(addToWishlist(1)); store.dispatch(addToWishlist(1)); expect(store.getState().wishlist.ids).toEqual([1]); });
