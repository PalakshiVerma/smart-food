import React from 'react';

const CATEGORIES = ['All', 'Breakfast', 'Lunch', 'Dinner', 'Dessert', 'Snack'];
const CUISINES = ['All', 'Italian', 'Asian', 'American', 'Mexican', 'Indian', 'Mediterranean', 'Pakistani', 'Japanese'];

export function FilterBar({
  category,
  setCategory,
  cuisine,
  setCuisine,
  sortBy,
  setSortBy,
  resultCount,
  onReset
}) {
  return (
    <div className="filter-bar">
      <div className="filter-chips">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            className={`chip ${category === cat ? 'active' : ''}`}
            onClick={() => setCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="filter-controls">
        <div className="select-group">
          <label htmlFor="cuisine-select">Cuisine:</label>
          <select
            id="cuisine-select"
            value={cuisine}
            onChange={(e) => setCuisine(e.target.value)}
          >
            {CUISINES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div className="select-group">
          <label htmlFor="sort-select">Sort By:</label>
          <select
            id="sort-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="rating-desc">⭐ Highest Rating</option>
            <option value="price-asc">💵 Price: Low to High</option>
            <option value="price-desc">💎 Price: High to Low</option>
            <option value="time-asc">⏱️ Prep Time: Shortest</option>
          </select>
        </div>

        <div className="filter-summary">
          <span>{resultCount} recipe(s) found</span>
          {(category !== 'All' || cuisine !== 'All' || sortBy !== 'rating-desc') && (
            <button className="btn-link" onClick={onReset}>
              Reset Filters
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
