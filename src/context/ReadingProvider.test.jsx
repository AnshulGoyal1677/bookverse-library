import { describe, expect, test, beforeEach } from "@jest/globals";
import { fireEvent, render, screen } from "@testing-library/react";
import { ReadingProvider } from "./ReadingProvider";
import { useReading } from "./useReading";

function ReadingHarness() {
  const { readingList, addToReadingList, updateReadingItem, removeFromReadingList } = useReading();
  const book = { id: "book-1", title: "React Basics", author: "A. Author", coverImage: "cover.jpg" };

  return (
    <div>
      <p data-testid="count">{readingList.length}</p>
      <p data-testid="status">{readingList[0]?.status || "none"}</p>
      <button onClick={() => addToReadingList(book)}>Add book</button>
      <button onClick={() => updateReadingItem("book-1", { status: "Reading", progress: 25 })}>Update progress</button>
      <button onClick={() => removeFromReadingList("book-1")}>Remove book</button>
    </div>
  );
}

beforeEach(() => localStorage.clear());

describe("ReadingProvider", () => {
  test("adds a book once and persists the reading list", () => {
    render(<ReadingProvider currentUser={{ email: "reader@example.com" }}><ReadingHarness /></ReadingProvider>);

    fireEvent.click(screen.getByRole("button", { name: "Add book" }));
    fireEvent.click(screen.getByRole("button", { name: "Add book" }));

    expect(screen.getByTestId("count")).toHaveTextContent("1");
    expect(JSON.parse(localStorage.getItem("bookverse_reading_list_reader@example.com"))).toHaveLength(1);
  });

  test("updates reading status and removes the item", () => {
    render(<ReadingProvider currentUser={{ email: "reader@example.com" }}><ReadingHarness /></ReadingProvider>);

    fireEvent.click(screen.getByRole("button", { name: "Add book" }));
    fireEvent.click(screen.getByRole("button", { name: "Update progress" }));
    expect(screen.getByTestId("status")).toHaveTextContent("Reading");

    fireEvent.click(screen.getByRole("button", { name: "Remove book" }));
    expect(screen.getByTestId("count")).toHaveTextContent("0");
  });
});
