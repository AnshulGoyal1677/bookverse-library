
import { useRef } from "react";

function SearchBar({ searchTerm, setSearchTerm }) {
  const inputRef = useRef(null);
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
      />
      {searchTerm && <button type="button" className="btn btn-outline" onClick={() => { setSearchTerm(""); inputRef.current?.focus(); }}>Clear</button>}
    </div>
  );
}

export default SearchBar;