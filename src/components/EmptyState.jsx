import React from 'react';

export function EmptyState({ onClear }) {
  return (
    <div className="empty-state animate-fade-in">
      <div className="empty-icon">🔍</div>
      <h3>No Recipes Found</h3>
      <p>We couldn't find any food items matching your search or filters.</p>
      {onClear && (
        <button className="btn btn-secondary" onClick={onClear}>
          Clear All Filters
        </button>
      )}
    </div>
  );
}
