// src/store/wishlistSlice.js
// A "slice" is one part of the Redux store plus the functions that change it.
// This slice holds the wishlist: a list of book ids, e.g. [1, 3, 5].

import { createSlice } from "@reduxjs/toolkit";
import { getWishlist } from "../utils/wishlist";

const wishlistSlice = createSlice({
  name: "wishlist",

  // The wishlist starts with whatever was saved in localStorage.
  initialState: { ids: getWishlist() },

  // Each function (reducer) gets the current state and an action.
  // action.payload is the value we send, e.g. dispatch(addToWishlist(3)) -> payload is 3.
  reducers: {
    // Put a whole new list in (used when another user logs in or out).
    setWishlist(state, action) {
      state.ids = action.payload;
    },

    // Make a new list with the book id added at the end.
    addToWishlist(state, action) {
      if (!state.ids.includes(action.payload)) state.ids.push(action.payload);
    },

    // Make a new list without that book id.
    removeFromWishlist(state, action) {
      state.ids = state.ids.filter((id) => id !== action.payload);
    },
  },
});

export const { setWishlist, addToWishlist, removeFromWishlist } = wishlistSlice.actions;
export default wishlistSlice.reducer;
