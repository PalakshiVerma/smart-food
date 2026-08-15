import React from 'react';

export function Loader({ count = 6 }) {
  return (
    <div className="loader-container">
      <div className="loader-header">
        <div className="spinner"></div>
        <p>Fetching delicious recipes...</p>
      </div>

      <div className="skeleton-grid">
        {Array.from({ length: count }).map((_, index) => (
          <div key={index} className="skeleton-card">
            <div className="skeleton-image shimmer"></div>
            <div className="skeleton-body">
              <div className="skeleton-line title shimmer"></div>
              <div className="skeleton-line short shimmer"></div>
              <div className="skeleton-footer">
                <div className="skeleton-line badge shimmer"></div>
                <div className="skeleton-line btn shimmer"></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
