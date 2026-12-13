const REVIEWS_KEY = "bookverse_reviews";

export function getReviews() {
  try {
    const items = JSON.parse(localStorage.getItem(REVIEWS_KEY) || "[]");
    return Array.isArray(items) ? items : [];
  } catch {
    return [];
  }
}

export function saveReview(review) {
  const reviews = getReviews();
  const updatedReviews = [
    { ...review, id: Date.now(), date: new Date().toISOString() },
    ...reviews,
  ];
  try {
    localStorage.setItem(REVIEWS_KEY, JSON.stringify(updatedReviews));
  } catch (error) {
    throw new Error("Could not save your review. Please check browser storage.", { cause: error });
  }
  return updatedReviews;
}

export function getBookReviews(bookId) {
  return getReviews().filter((review) => String(review.bookId) === String(bookId));
}
