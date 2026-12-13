import { beforeEach, describe, expect, test } from "@jest/globals";
import wishlistReducer, {
  addToWishlist,
  removeFromWishlist,
  setWishlist,
} from "./wishlistSlice";

beforeEach(() => localStorage.clear());

describe("wishlist Redux slice", () => {
  test("starts with an empty wishlist when nothing is saved", () => {
    expect(wishlistReducer(undefined, { type: "@@INIT" })).toEqual({ ids: [] });
  });

  test("adds a book id", () => {
    const state = wishlistReducer({ ids: [1] }, addToWishlist(2));
    expect(state.ids).toEqual([1, 2]);
  });

  test("removes a book id", () => {
    const state = wishlistReducer({ ids: [1, 2, 3] }, removeFromWishlist(2));
    expect(state.ids).toEqual([1, 3]);
  });

  test("replaces the wishlist ids", () => {
    const state = wishlistReducer({ ids: [1] }, setWishlist([4, 5]));
    expect(state.ids).toEqual([4, 5]);
  });
});
