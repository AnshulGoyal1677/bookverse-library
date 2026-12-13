import { describe, expect, jest, test } from "@jest/globals";
import { fireEvent, render, screen } from "@testing-library/react";
import SearchBar from "./SearchBar";

describe("SearchBar", () => {
  test("shows the current search value", () => {
    render(<SearchBar searchTerm="Dune" setSearchTerm={() => {}} />);
    expect(screen.getByPlaceholderText(/search books by title or author/i)).toHaveValue("Dune");
  });

  test("notifies the parent when the search value changes", () => {
    const setSearchTerm = jest.fn();
    render(<SearchBar searchTerm="" setSearchTerm={setSearchTerm} />);

    fireEvent.change(screen.getByPlaceholderText(/search books by title or author/i), {
      target: { value: "Dune" },
    });

    expect(setSearchTerm).toHaveBeenCalledWith("Dune");
  });
});
