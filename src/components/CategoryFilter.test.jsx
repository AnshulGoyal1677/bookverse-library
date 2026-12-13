import { describe, expect, jest, test } from "@jest/globals";
import { fireEvent, render, screen } from "@testing-library/react";
import CategoryFilter from "./CategoryFilter";

describe("CategoryFilter", () => {
  test("renders the available categories", () => {
    render(
      <CategoryFilter
        categories={["All", "Fiction", "Technology"]}
        selectedCategory="All"
        setSelectedCategory={() => {}}
      />
    );

    expect(screen.getByRole("button", { name: "Fiction" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Technology" })).toBeInTheDocument();
  });

  test("calls the selection handler when a category is clicked", () => {
    const setSelectedCategory = jest.fn();
    render(
      <CategoryFilter
        categories={["All", "Fiction"]}
        selectedCategory="All"
        setSelectedCategory={setSelectedCategory}
      />
    );

    fireEvent.click(screen.getByRole("button", { name: "Fiction" }));
    expect(setSelectedCategory).toHaveBeenCalledWith("Fiction");
  });
});
