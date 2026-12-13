import { configureStore } from '@reduxjs/toolkit';
import wishlistReducer from './wishlistSlice';
import { getWishlist, saveWishlist } from '../utils/wishlist';
export function createUserStore(email = null) {
  const store = configureStore({ reducer: { wishlist: wishlistReducer }, preloadedState: { wishlist: { ids: getWishlist(email) } } });
  store.subscribe(() => saveWishlist(store.getState().wishlist.ids, email));
  return store;
}
