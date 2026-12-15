import { useRef } from "react";

function SearchBar({ searchTerm, setSearchTerm }) {
  const inputRef = useRef(null);

  const clearSearch = () => {
    setSearchTerm("");
    inputRef.current?.focus();
  };

  const handleKeyDown = (e) => {
    if (e.key === "Escape" && searchTerm) {
      clearSearch();
    }
  };

  return (
    <div className="search-container">
      <input
        ref={inputRef}
        aria-label="Search books"
        type="text"
        className="search-input"
        placeholder="Search books by title or author..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        onKeyDown={handleKeyDown}
      />

      {searchTerm && (
        <button
          type="button"
          className="btn btn-outline"
          onClick={clearSearch}
        >
          Clear
        </button>
      )}
    </div>
  );
}

export default SearchBar;