import React from 'react';
import { calculatePrice, formatCurrency } from '../utils/priceCalculator';

export function FoodCard({ recipe, onAddToCart, onSelectRecipe }) {
  const price = calculatePrice(recipe);

  return (
    <div className="food-card animate-fade-in">
      <div className="food-card-image-wrapper" onClick={() => onSelectRecipe(recipe)}>
        <img
          src={recipe.image}
          alt={recipe.name}
          className="food-card-image"
          loading="lazy"
        />
        <span className="cuisine-badge">{recipe.cuisine || 'Global'}</span>
        <div className="food-card-overlay">
          <span>Quick View 👁️</span>
        </div>
      </div>

      <div className="food-card-content">
        <div className="food-card-header">
          <h3 className="food-card-title" onClick={() => onSelectRecipe(recipe)}>
            {recipe.name}
          </h3>
          <div className="food-card-rating">
            <span className="star">⭐</span>
            <span className="rating-score">{recipe.rating || 4.5}</span>
            <span className="review-count">({recipe.reviewCount || 42})</span>
          </div>
        </div>

        <div className="food-card-meta">
          <span>⏱️ {recipe.prepTimeMinutes + recipe.cookTimeMinutes} min</span>
          <span>🔥 {recipe.caloriesPerServing || 320} kcal</span>
          <span>🍽️ {recipe.mealType?.[0] || 'Meal'}</span>
        </div>

        <div className="food-card-footer">
          <div className="food-card-price">
            <span className="price-label">Price</span>
            <span className="price-amount">{formatCurrency(price)}</span>
          </div>

          <button
            className="btn btn-primary add-cart-btn"
            onClick={(e) => {
              e.stopPropagation();
              onAddToCart({ ...recipe, price });
            }}
          >
            <span>+ Add</span>
          </button>
        </div>
      </div>
    </div>
  );
}
