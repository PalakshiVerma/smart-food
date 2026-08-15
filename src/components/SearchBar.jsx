import React from 'react';

export function SearchBar({ search, setSearch }) {
  return (
    <div className="search-bar-wrapper">
      <span className="search-icon">🔍</span>
      <input
        type="text"
        className="search-input"
        placeholder="Search food by name, ingredients, or cuisine..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      {search && (
        <button
          className="clear-search-btn"
          onClick={() => setSearch('')}
          aria-label="Clear search"
        >
          ✕
        </button>
      )}
    </div>
  );
}
