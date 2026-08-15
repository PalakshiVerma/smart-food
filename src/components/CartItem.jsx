import React from 'react';
import { formatCurrency } from '../utils/priceCalculator';

export function CartItem({ item, onUpdateQuantity, onRemoveItem }) {
  const lineTotal = item.price * item.quantity;

  return (
    <div className="cart-item">
      <img src={item.image} alt={item.name} className="cart-item-image" />

      <div className="cart-item-details">
        <h4 className="cart-item-title">{item.name}</h4>
        <span className="cart-item-cuisine">{item.cuisine || 'Specialty'}</span>
        <span className="cart-item-unit-price">{formatCurrency(item.price)} each</span>
      </div>

      <div className="cart-item-controls">
        <div className="quantity-picker sm">
          <button
            className="qty-btn"
            onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
            aria-label="Decrease quantity"
          >
            -
          </button>
          <span className="qty-number">{item.quantity}</span>
          <button
            className="qty-btn"
            onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
            aria-label="Increase quantity"
          >
            +
          </button>
        </div>

        <div className="cart-item-total">{formatCurrency(lineTotal)}</div>

        <button
          className="remove-item-btn"
          onClick={() => onRemoveItem(item.id)}
          title="Remove item"
          aria-label="Remove item"
        >
          🗑️
        </button>
      </div>
    </div>
  );
}
