// src/utils/bookManagement.js
// Helper functions for books that the logged-in user adds themselves.
// These are stored separately from the built-in books.js list so we
// never accidentally overwrite the starter catalogue.

import { books } from "../data/books.js";

const USER_BOOKS_KEY = "bookverse_user_books";
const DELETED_IDS_KEY = "bookverse_deleted_book_ids";

function readStoredArray(key) {
  try {
    const saved = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

export function getUserBooks() {
  return readStoredArray(USER_BOOKS_KEY);
}

export function addUserBook(book) {
  const userBooks = getUserBooks();

  const newBook = {
    ...book,
    id: Date.now(), // simple unique id based on current time
    isUserAdded: true,
  };

  userBooks.push(newBook);
  localStorage.setItem(USER_BOOKS_KEY, JSON.stringify(userBooks));

  return newBook;
}

export function updateUserBook(bookId, changes) {
  const userBooks = getUserBooks();
  const bookIndex = userBooks.findIndex((book) => String(book.id) === String(bookId));

  if (bookIndex === -1) {
    return null;
  }

  const updatedBook = {
    ...userBooks[bookIndex],
    ...changes,
    id: userBooks[bookIndex].id,
    isUserAdded: true,
  };

  userBooks[bookIndex] = updatedBook;
  localStorage.setItem(USER_BOOKS_KEY, JSON.stringify(userBooks));
  return updatedBook;
}

export function deleteUserBook(bookId) {
  const userBooks = getUserBooks().filter((book) => String(book.id) !== String(bookId));
  localStorage.setItem(USER_BOOKS_KEY, JSON.stringify(userBooks));
}

// Ids of built-in books the user has deleted, e.g. [1, 4]
function getDeletedBookIds() {
  return readStoredArray(DELETED_IDS_KEY);
}

// Delete ANY book. books.js is a fixed file, so for built-in books we
// remember their id and hide them instead of removing them from the file.
export function deleteBook(book) {
  if (book.isUserAdded) {
    deleteUserBook(book.id);
  } else {
    const deletedIds = getDeletedBookIds();
    deletedIds.push(book.id);
    localStorage.setItem(DELETED_IDS_KEY, JSON.stringify(deletedIds));
  }
}

// Built-in books + user-added books, without the ones that were deleted.
export function getAllBooks() {
  const deletedIds = getDeletedBookIds();
  const allBooks = [...books, ...getUserBooks()];
  return allBooks.filter((book) => !deletedIds.includes(book.id));
}
