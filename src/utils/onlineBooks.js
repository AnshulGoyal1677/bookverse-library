// Gets paginated books from the Open Library API.

import { getJSON } from './apiClient';

export const BOOKS_PER_PAGE = 20;

export async function fetchOnlineBooks(page) {
  // Validate the page number before making an API request.
  if (!Number.isInteger(page) || page < 1) {
    throw new Error('Invalid page number');
  }

  const url =
    "https://openlibrary.org/search.json?q=subject:fiction" +
    "&fields=key,title,author_name,cover_i,ratings_average" +
    "&limit=" + BOOKS_PER_PAGE +
    "&page=" + page;

  const data = await getJSON(url);

  // Validate the structure of the API response.
  if (
    !data ||
    !Array.isArray(data.docs) ||
    !Number.isInteger(data.numFound) ||
    data.numFound < 0
  ) {
    throw new Error('Invalid book response');
  }

  // Ignore incomplete or invalid book records.
  const booksWithCover = data.docs.filter((doc) =>
    doc &&
    Number.isInteger(doc.cover_i) &&
    doc.cover_i > 0 &&
    typeof doc.title === "string" &&
    doc.title.trim().length > 0 &&
    typeof doc.key === "string" &&
    /^\/works\/OL[0-9]+W$/.test(doc.key)
  );

  const books = booksWithCover.map((doc) => {
    const author = Array.isArray(doc.author_name)
      ? doc.author_name.find(
          name => typeof name === "string" && name.trim().length > 0
        )
      : undefined;

    const book = {
      id: doc.key,
      title: doc.title.trim(),
      author: author?.trim() || "Unknown author",
      category: "Fiction",

      // Open Library does not provide prices.
      // Generate a consistent sample price using the cover ID.
      price: 5 + (doc.cover_i % 2500) / 100,

      coverImage:
        "https://covers.openlibrary.org/b/id/" +
        doc.cover_i + "-M.jpg",

      isFromApi: true,
      link: "https://openlibrary.org" + doc.key,
    };

    // Include the rating only if it is valid.
    if (
      Number.isFinite(doc.ratings_average) &&
      doc.ratings_average > 0 &&
      doc.ratings_average <= 5
    ) {
      book.rating = Math.round(doc.ratings_average * 10) / 10;
    }

    return book;
  });

  return { books, total: data.numFound };
}