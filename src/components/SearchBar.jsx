import { useState } from "react";
import "./SearchBar.css";

const SearchBar = () => {
  const [query, setQuery] = useState("");

  const handleSearch = () => {
    if (!query.trim()) return;
    window.location.href = `/search?medicine=${query}`;
  };

  return (
    <div className="input-group search-wrapper w-75 mx-auto">
      <input
        type="text"
        className="form-control form-control-lg"
        placeholder="Search medicine…"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <button
        className="btn btn-warning fw-bold px-4"
        onClick={handleSearch}
      >
        Search
      </button>
    </div>
  );
};

export default SearchBar;
