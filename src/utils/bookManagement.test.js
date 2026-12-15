import { beforeEach, describe, expect, jest, test } from "@jest/globals";
import { books as starterBooks } from "../data/books";
import {
  addUserBook,
  deleteBook,
  deleteUserBook,
  getAllBooks,
  getUserBooks,
  updateUserBook,
} from "./bookManagement";

const sampleBook = {
  title: "Testing React",
  author: "A. Developer",
  category: "Technology",
  price: 12.5,
  rating: 4.5,
};

beforeEach(() => {
  localStorage.clear();
});

describe("bookManagement utilities", () => {
  test("adds a user book and persists it in localStorage", () => {
    jest.spyOn(Date, "now").mockReturnValue(123456);

    const created = addUserBook(sampleBook);

    expect(created).toMatchObject({
      ...sampleBook,
      id: 123456,
      isUserAdded: true,
    });
    expect(getUserBooks()).toHaveLength(1);
    expect(getUserBooks()[0].title).toBe("Testing React");
  });

  test("updates an existing user book without changing its id", () => {
    jest.spyOn(Date, "now").mockReturnValue(100);
    const created = addUserBook(sampleBook);

    const updated = updateUserBook(created.id, { title: "Updated title", price: 15 });

    expect(updated).toMatchObject({ id: created.id, title: "Updated title", price: 15 });
    expect(getUserBooks()).toHaveLength(1);
  });

  test("returns null when asked to update a missing book", () => {
    expect(updateUserBook("missing-id", { title: "No book" })).toBeNull();
  });

  test("deletes a user-added book", () => {
    jest.spyOn(Date, "now").mockReturnValue(200);
    const created = addUserBook(sampleBook);

    deleteUserBook(created.id);

    expect(getUserBooks()).toHaveLength(0);
  });

  test("hides a built-in book without mutating the starter catalogue", () => {
    const builtInBook = starterBooks[0];
    expect(getAllBooks().some((book) => book.id === builtInBook.id)).toBe(true);

    deleteBook(builtInBook);

    expect(getAllBooks().some((book) => book.id === builtInBook.id)).toBe(false);
    expect(starterBooks.some((book) => book.id === builtInBook.id)).toBe(true);
  });
});
