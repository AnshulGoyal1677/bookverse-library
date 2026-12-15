import { afterEach, beforeEach, describe, expect, jest, test } from "@jest/globals";
import { fetchOnlineBooks } from "./onlineBooks";
const originalFetch = global.fetch;

beforeEach(() => {
  global.fetch = jest.fn();
});

afterEach(() => {
  global.fetch = originalFetch;
  jest.restoreAllMocks();
});

describe("fetchOnlineBooks", () => {
  test("requests a page and maps API records into BookVerse book objects", async () => {
    global.fetch.mockResolvedValue({
      ok: true,
      json: async () => ({
        numFound: 2,
        docs: [
          { key: "/works/OL1W", title: "The Test Book", author_name: ["A. Author"], cover_i: 100, ratings_average: 4.26 },
          { key: "/works/OL2W", title: "No Cover Book" },
        ],
      }),
    });

    const result = await fetchOnlineBooks(2);

    expect(global.fetch).toHaveBeenCalledWith(expect.stringContaining("page=2"));
    expect(result.total).toBe(2);
    expect(result.books).toHaveLength(1);
    expect(result.books[0]).toMatchObject({
      id: "/works/OL1W",
      title: "The Test Book",
      author: "A. Author",
      category: "Fiction",
      rating: 4.3,
      isFromApi: true,
    });
  });

  test("throws a useful error when the API returns a non-success status", async () => {
    global.fetch.mockResolvedValue({ ok: false, status: 503 });
    await expect(fetchOnlineBooks(1)).rejects.toThrow("Open Library returned an error");
  });

  test("propagates network errors", async () => {
    global.fetch.mockRejectedValue(new Error("Network unavailable"));
    await expect(fetchOnlineBooks(1)).rejects.toThrow("Network unavailable");
  });

  test("rejects invalid page numbers without making an API request", async () => {
    const invalidPages = [0, -1, 1.5, "2", undefined, NaN];

    for (const page of invalidPages) {
      await expect(fetchOnlineBooks(page))
        .rejects.toThrow("Invalid page number");
    }

    expect(global.fetch).not.toHaveBeenCalled();
  });

  test("returns an empty list when no books are available", async () => {
    global.fetch.mockResolvedValue({
      ok: true,
      json: async () => ({
        numFound: 0,
        docs: [],
      }),
    });

    const result = await fetchOnlineBooks(1);

    expect(result).toEqual({
      books: [],
      total: 0,
    });
  });

  test("rejects an invalid API response", async () => {
    global.fetch.mockResolvedValue({
      ok: true,
      json: async () => ({
        numFound: 10,
        docs: null,
      }),
    });

    await expect(fetchOnlineBooks(1))
      .rejects.toThrow("Invalid book response");
  });

  test("rejects a null API response", async () => {
    global.fetch.mockResolvedValue({
      ok: true,
      json: async () => null,
    });

    await expect(fetchOnlineBooks(1))
      .rejects.toThrow("Invalid book response");
  });

  test("rejects invalid total book counts", async () => {
    const invalidTotals = [-1, undefined, "10", 1.5];

    for (const total of invalidTotals) {
      global.fetch.mockResolvedValue({
        ok: true,
        json: async () => ({
          numFound: total,
          docs: [],
        }),
      });

      await expect(fetchOnlineBooks(1))
        .rejects.toThrow("Invalid book response");
    }
  });

  test("skips incomplete and invalid book records", async () => {
    global.fetch.mockResolvedValue({
      ok: true,
      json: async () => ({
        numFound: 6,
        docs: [
          null,
          {
            key: "/works/OL1W",
            title: "Valid Book",
            cover_i: 100,
          },
          {
            key: "/works/OL2W",
            title: "Missing Cover",
          },
          {
            key: "/works/OL3W",
            title: "Invalid Cover",
            cover_i: -100,
          },
          {
            key: "invalid-key",
            title: "Invalid Key",
            cover_i: 200,
          },
          {
            key: "/works/OL4W",
            title: "   ",
            cover_i: 300,
          },
        ],
      }),
    });

    const result = await fetchOnlineBooks(1);

    expect(result.books).toHaveLength(1);
    expect(result.books[0].title).toBe("Valid Book");
    expect(result.total).toBe(6);
  });

  test("provides a fallback for missing authors and omits missing ratings", async () => {
    global.fetch.mockResolvedValue({
      ok: true,
      json: async () => ({
        numFound: 1,
        docs: [
          {
            key: "/works/OL1W",
            title: "Unknown Book",
            cover_i: 100,
          },
        ],
      }),
    });

    const result = await fetchOnlineBooks(1);

    expect(result.books[0].author).toBe("Unknown author");
    expect(result.books[0]).not.toHaveProperty("rating");
  });

  test("uses the first valid author and ignores invalid ratings", async () => {
    global.fetch.mockResolvedValue({
      ok: true,
      json: async () => ({
        numFound: 1,
        docs: [
          {
            key: "/works/OL1W",
            title: "  Test Book  ",
            author_name: [null, "", "  Valid Author  "],
            cover_i: 100,
            ratings_average: 8,
          },
        ],
      }),
    });

    const result = await fetchOnlineBooks(1);

    expect(result.books[0].title).toBe("Test Book");
    expect(result.books[0].author).toBe("Valid Author");
    expect(result.books[0]).not.toHaveProperty("rating");
  });

  test("propagates JSON parsing errors", async () => {
    global.fetch.mockResolvedValue({
      ok: true,
      json: async () => {
        throw new SyntaxError("Invalid JSON");
      },
    });

    await expect(fetchOnlineBooks(1))
      .rejects.toThrow("Invalid JSON");
  });
});