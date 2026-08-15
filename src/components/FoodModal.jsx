import React, { useState } from 'react';
import { calculatePrice, formatCurrency } from '../utils/priceCalculator';

export function FoodModal({ recipe, onClose, onAddToCart }) {
  const [quantity, setQuantity] = useState(1);

  if (!recipe) return null;

  const unitPrice = calculatePrice(recipe);
  const totalPrice = unitPrice * quantity;

  const handleAdd = () => {
    onAddToCart({
      ...recipe,
      price: unitPrice,
      quantityToAdd: quantity
    });
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-content animate-fade-in" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
          ✕
        </button>

        <div className="modal-grid">
          <div className="modal-image-container">
            <img src={recipe.image} alt={recipe.name} className="modal-image" />
            <span className="modal-cuisine-tag">{recipe.cuisine || 'Global'}</span>
          </div>

          <div className="modal-info">
            <div className="modal-header">
              <h2>{recipe.name}</h2>
              <div className="modal-badges">
                <span className="modal-badge star-badge">⭐ {recipe.rating || 4.5}</span>
                <span className="modal-badge">⏱️ {recipe.prepTimeMinutes + recipe.cookTimeMinutes} mins</span>
                <span className="modal-badge">🔥 {recipe.caloriesPerServing || 350} kcal</span>
                <span className="modal-badge diff-badge">{recipe.difficulty || 'Easy'}</span>
              </div>
            </div>

            <div className="modal-section">
              <h4>🛒 Ingredients</h4>
              <ul className="ingredients-list">
                {recipe.ingredients?.map((item, idx) => (
                  <li key={idx}>• {item}</li>
                ))}
              </ul>
            </div>

            <div className="modal-section">
              <h4>👨‍🍳 Instructions</h4>
              <ol className="instructions-list">
                {recipe.instructions?.map((step, idx) => (
                  <li key={idx}>{step}</li>
                ))}
              </ol>
            </div>

            <div className="modal-footer">
              <div className="quantity-picker">
                <button
                  className="qty-btn"
                  onClick={() => setQuantity(q => Math.max(1, q - 1))}
                >
                  -
                </button>
                <span className="qty-number">{quantity}</span>
                <button
                  className="qty-btn"
                  onClick={() => setQuantity(q => q + 1)}
                >
                  +
                </button>
              </div>

              <div className="modal-action-group">
                <div className="total-price-display">
                  <span className="label">Total</span>
                  <span className="amount">{formatCurrency(totalPrice)}</span>
                </div>

                <button className="btn btn-primary add-modal-btn" onClick={handleAdd}>
                  Add {quantity} to Cart 🛒
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
