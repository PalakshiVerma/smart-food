import React from 'react';

export function ErrorMessage({ message, onRetry }) {
  return (
    <div className="error-card animate-fade-in">
      <div className="error-icon">⚠️</div>
      <h3 className="error-title">Unable to Load Food Items</h3>
      <p className="error-message">{message || 'Something went wrong while connecting to the API.'}</p>
      
      {onRetry && (
        <button className="btn btn-primary" onClick={() => onRetry(false)}>
          🔄 Try Again
        </button>
      )}
    </div>
  );
}
