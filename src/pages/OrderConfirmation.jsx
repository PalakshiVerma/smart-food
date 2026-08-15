import React from 'react';
import { formatCurrency } from '../utils/priceCalculator';

export function OrderConfirmation({ order, onOrderMore }) {
  if (!order) {
    return (
      <div className="order-conf-empty animate-fade-in">
        <h2>No Active Order Found</h2>
        <button className="btn btn-primary" onClick={onOrderMore}>
          Back to Menu 🍕
        </button>
      </div>
    );
  }

  const { orderId, items, customer, placedAt } = order;
  const subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const deliveryFee = subtotal >= 499 ? 0 : 40;
  const tax = Math.round(subtotal * 0.05);
  const grandTotal = subtotal + deliveryFee + tax;

  return (
    <div className="order-conf-page animate-fade-in">
      <div className="order-conf-card">
        <div className="conf-icon-wrapper">
          <div className="conf-success-icon">🎉</div>
        </div>

        <h2>Order Placed Successfully!</h2>
        <p className="order-id-badge">Order ID: #{orderId}</p>
        <span className="order-time">Placed at {placedAt} • Estimated Delivery: 30-40 min</span>

        <div className="delivery-status-tracker">
          <div className="tracker-step active">
            <span className="step-num">1</span>
            <span>Confirmed</span>
          </div>
          <div className="tracker-step active">
            <span className="step-num">2</span>
            <span>Preparing</span>
          </div>
          <div className="tracker-step">
            <span className="step-num">3</span>
            <span>Out for Delivery</span>
          </div>
        </div>

        <div className="receipt-section">
          <h3>Customer Details</h3>
          <div className="receipt-details-grid">
            <div>
              <span className="label">Name:</span>
              <strong className="value">{customer.fullName}</strong>
            </div>
            <div>
              <span className="label">Phone:</span>
              <strong className="value">{customer.phone}</strong>
            </div>
            <div>
              <span className="label">Address:</span>
              <strong className="value">{customer.address}, {customer.city} - {customer.pinCode}</strong>
            </div>
            <div>
              <span className="label">Payment Method:</span>
              <strong className="value" style={{ textTransform: 'uppercase' }}>{customer.paymentMethod}</strong>
            </div>
          </div>
        </div>

        <div className="receipt-section">
          <h3>Ordered Items ({items.length})</h3>
          <div className="receipt-items-table">
            {items.map((item) => (
              <div key={item.id} className="receipt-item-row">
                <span>{item.quantity}x {item.name}</span>
                <span>{formatCurrency(item.price * item.quantity)}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="receipt-total-bar">
          <span>Amount Paid</span>
          <span className="total-amount">{formatCurrency(grandTotal)}</span>
        </div>

        <button className="btn btn-primary order-more-btn" onClick={onOrderMore}>
          Order More Food 🍕
        </button>
      </div>
    </div>
  );
}
