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

  test("hides the clear button when the search is empty", () => {
    render(
      <SearchBar searchTerm="" setSearchTerm={() => {}} />
    );

    expect(
      screen.queryByRole("button", { name: "Clear" })
    ).not.toBeInTheDocument();
  });

  test("clears the search and restores input focus", () => {
    const setSearchTerm = jest.fn();

    render(
      <SearchBar
        searchTerm="Dune"
        setSearchTerm={setSearchTerm}
      />
    );

    fireEvent.click(
      screen.getByRole("button", { name: "Clear" })
    );

    expect(setSearchTerm).toHaveBeenCalledWith("");

    expect(
      screen.getByRole("textbox", { name: "Search books" })
    ).toHaveFocus();
  });

  test("pressing Escape clears the search", () => {
    const setSearchTerm = jest.fn();

    render(
      <SearchBar
        searchTerm="Dune"
        setSearchTerm={setSearchTerm}
      />
    );

    fireEvent.keyDown(
      screen.getByRole("textbox", { name: "Search books" }),
      { key: "Escape" }
    );

    expect(setSearchTerm).toHaveBeenCalledWith("");
  });

  test("pressing Escape on an empty search does nothing", () => {
    const setSearchTerm = jest.fn();

    render(
      <SearchBar
        searchTerm=""
        setSearchTerm={setSearchTerm}
      />
    );

    fireEvent.keyDown(
      screen.getByRole("textbox", { name: "Search books" }),
      { key: "Escape" }
    );

    expect(setSearchTerm).not.toHaveBeenCalled();
  });

  test("accepts search input containing special characters", () => {
    const setSearchTerm = jest.fn();

    render(
      <SearchBar
        searchTerm=""
        setSearchTerm={setSearchTerm}
      />
    );

    fireEvent.change(
      screen.getByRole("textbox", { name: "Search books" }),
      { target: { value: "J.R.R. Tolkien & Friends" } }
    );

    expect(setSearchTerm).toHaveBeenCalledWith(
      "J.R.R. Tolkien & Friends"
    );
  });
});
