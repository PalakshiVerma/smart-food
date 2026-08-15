import React from 'react';
import { formatCurrency } from '../utils/priceCalculator';

const FREE_DELIVERY_THRESHOLD = 499;
const STANDARD_DELIVERY_FEE = 40;
const TAX_RATE = 0.05; // 5% GST

export function CartSummary({ cart, onProceedToCheckout }) {
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const deliveryFee = subtotal >= FREE_DELIVERY_THRESHOLD || subtotal === 0 ? 0 : STANDARD_DELIVERY_FEE;
  const tax = Math.round(subtotal * TAX_RATE);
  const grandTotal = subtotal + deliveryFee + tax;

  const freeDeliveryDiff = FREE_DELIVERY_THRESHOLD - subtotal;
  const deliveryProgress = Math.min(100, Math.round((subtotal / FREE_DELIVERY_THRESHOLD) * 100));

  return (
    <div className="cart-summary-card">
      <h3 className="summary-title">Order Summary 🧾</h3>

      {subtotal < FREE_DELIVERY_THRESHOLD && subtotal > 0 && (
        <div className="free-delivery-banner">
          <p>Add <strong>{formatCurrency(freeDeliveryDiff)}</strong> more for 🚚 FREE Delivery!</p>
          <div className="progress-bar-bg">
            <div className="progress-bar-fill" style={{ width: `${deliveryProgress}%` }}></div>
          </div>
        </div>
      )}

      {subtotal >= FREE_DELIVERY_THRESHOLD && (
        <div className="free-delivery-unlocked">
          🎉 Congratulations! You unlocked <strong>FREE Delivery</strong>
        </div>
      )}

      <div className="summary-rows">
        <div className="summary-row">
          <span>Items Subtotal</span>
          <span>{formatCurrency(subtotal)}</span>
        </div>

        <div className="summary-row">
          <span>Delivery Fee</span>
          <span>
            {deliveryFee === 0 ? (
              <strong className="text-accent">FREE</strong>
            ) : (
              formatCurrency(deliveryFee)
            )}
          </span>
        </div>

        <div className="summary-row">
          <span>GST & Restaurant Tax (5%)</span>
          <span>{formatCurrency(tax)}</span>
        </div>

        <div className="summary-row total-row">
          <span>Grand Total</span>
          <span>{formatCurrency(grandTotal)}</span>
        </div>
      </div>

      <button
        className="btn btn-primary checkout-btn"
        disabled={cart.length === 0}
        onClick={onProceedToCheckout}
      >
        Proceed to Checkout ➡️
      </button>
    </div>
  );
}
