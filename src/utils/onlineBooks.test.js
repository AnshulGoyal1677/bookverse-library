import { afterEach, beforeEach, describe, expect, jest, test } from "@jest/globals";
import { fetchOnlineBooks } from "./onlineBooks";

beforeEach(() => {
  global.fetch = jest.fn();
});

afterEach(() => {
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
});
