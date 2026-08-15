import React from 'react';
import { CartItem } from '../components/CartItem';
import { CartSummary } from '../components/CartSummary';

export function Cart({
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onProceedToCheckout,
  onGoToMenu
}) {
  if (!cart || cart.length === 0) {
    return (
      <div className="cart-empty-page animate-fade-in">
        <div className="empty-cart-icon">🛒</div>
        <h2>Your Cart is Empty</h2>
        <p>Looks like you haven't added any delicious food items yet.</p>
        <button className="btn btn-primary" onClick={onGoToMenu}>
          Explore Menu 🍕
        </button>
      </div>
    );
  }

  return (
    <div className="cart-page animate-fade-in">
      <div className="cart-page-header">
        <h2>Your Shopping Cart 🛒</h2>
        <button className="btn-link text-danger" onClick={onClearCart}>
          Clear All Items
        </button>
      </div>

      <div className="cart-layout">
        <div className="cart-items-list">
          {cart.map((item) => (
            <CartItem
              key={item.id}
              item={item}
              onUpdateQuantity={onUpdateQuantity}
              onRemoveItem={onRemoveItem}
            />
          ))}
        </div>

        <div className="cart-sidebar">
          <CartSummary cart={cart} onProceedToCheckout={onProceedToCheckout} />
        </div>
      </div>
    </div>
  );
}
