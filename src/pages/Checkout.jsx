import React, { useState } from 'react';
import { formatCurrency } from '../utils/priceCalculator';
import { validateCheckoutForm } from '../utils/validators';

const FREE_DELIVERY_THRESHOLD = 499;
const STANDARD_DELIVERY_FEE = 40;
const TAX_RATE = 0.05;

export function Checkout({ cart, onPlaceOrder, onBackToCart }) {
  // Controlled Inputs Form State
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    pinCode: '',
    paymentMethod: 'upi',
    notes: ''
  });

  const [errors, setErrors] = useState({});

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear field error on edit
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { isValid, errors: validationErrors } = validateCheckoutForm(formData);

    if (!isValid) {
      setErrors(validationErrors);
      return;
    }

    onPlaceOrder(formData);
  };

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const deliveryFee = subtotal >= FREE_DELIVERY_THRESHOLD || subtotal === 0 ? 0 : STANDARD_DELIVERY_FEE;
  const tax = Math.round(subtotal * TAX_RATE);
  const grandTotal = subtotal + deliveryFee + tax;

  return (
    <div className="checkout-page animate-fade-in">
      <div className="checkout-header">
        <button className="btn-link" onClick={onBackToCart}>
          ⬅️ Back to Cart
        </button>
        <h2>Checkout Details 💳</h2>
      </div>

      <div className="checkout-layout">
        <form className="checkout-form-card" onSubmit={handleSubmit} noValidate>
          <h3 className="form-section-title">1. Customer Information</h3>

          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="fullName">Full Name *</label>
              <input
                type="text"
                id="fullName"
                name="fullName"
                className={`form-input ${errors.fullName ? 'invalid' : ''}`}
                placeholder="e.g. Palakshi Verma"
                value={formData.fullName}
                onChange={handleInputChange}
              />
              {errors.fullName && <span className="field-error">{errors.fullName}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address *</label>
              <input
                type="email"
                id="email"
                name="email"
                className={`form-input ${errors.email ? 'invalid' : ''}`}
                placeholder="e.g. palakshi@example.com"
                value={formData.email}
                onChange={handleInputChange}
              />
              {errors.email && <span className="field-error">{errors.email}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="phone">Phone Number (10 Digits) *</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                className={`form-input ${errors.phone ? 'invalid' : ''}`}
                placeholder="e.g. 9876543210"
                value={formData.phone}
                onChange={handleInputChange}
              />
              {errors.phone && <span className="field-error">{errors.phone}</span>}
            </div>
          </div>

          <h3 className="form-section-title" style={{ marginTop: '1.5rem' }}>
            2. Delivery Address
          </h3>

          <div className="form-grid">
            <div className="form-group full-width">
              <label htmlFor="address">Street Address *</label>
              <input
                type="text"
                id="address"
                name="address"
                className={`form-input ${errors.address ? 'invalid' : ''}`}
                placeholder="e.g. Flat 402, Sunshine Apartments, MG Road"
                value={formData.address}
                onChange={handleInputChange}
              />
              {errors.address && <span className="field-error">{errors.address}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="city">City *</label>
              <input
                type="text"
                id="city"
                name="city"
                className={`form-input ${errors.city ? 'invalid' : ''}`}
                placeholder="e.g. Bengaluru"
                value={formData.city}
                onChange={handleInputChange}
              />
              {errors.city && <span className="field-error">{errors.city}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="pinCode">PIN Code (6 Digits) *</label>
              <input
                type="text"
                id="pinCode"
                name="pinCode"
                className={`form-input ${errors.pinCode ? 'invalid' : ''}`}
                placeholder="e.g. 560001"
                value={formData.pinCode}
                onChange={handleInputChange}
              />
              {errors.pinCode && <span className="field-error">{errors.pinCode}</span>}
            </div>
          </div>

          <h3 className="form-section-title" style={{ marginTop: '1.5rem' }}>
            3. Payment Method
          </h3>

          <div className="payment-options">
            <label className={`payment-card ${formData.paymentMethod === 'upi' ? 'selected' : ''}`}>
              <input
                type="radio"
                name="paymentMethod"
                value="upi"
                checked={formData.paymentMethod === 'upi'}
                onChange={handleInputChange}
              />
              <span>📱 UPI (GPay / PhonePe / Paytm)</span>
            </label>

            <label className={`payment-card ${formData.paymentMethod === 'card' ? 'selected' : ''}`}>
              <input
                type="radio"
                name="paymentMethod"
                value="card"
                checked={formData.paymentMethod === 'card'}
                onChange={handleInputChange}
              />
              <span>💳 Credit / Debit Card</span>
            </label>

            <label className={`payment-card ${formData.paymentMethod === 'cod' ? 'selected' : ''}`}>
              <input
                type="radio"
                name="paymentMethod"
                value="cod"
                checked={formData.paymentMethod === 'cod'}
                onChange={handleInputChange}
              />
              <span>💵 Cash on Delivery</span>
            </label>
          </div>

          <div className="form-group" style={{ marginTop: '1.25rem' }}>
            <label htmlFor="notes">Delivery Instructions (Optional)</label>
            <textarea
              id="notes"
              name="notes"
              rows="2"
              className="form-input"
              placeholder="e.g. Leave at door, don't ring doorbell..."
              value={formData.notes}
              onChange={handleInputChange}
            ></textarea>
          </div>

          <button type="submit" className="btn btn-primary submit-order-btn">
            Confirm & Place Order ({formatCurrency(grandTotal)}) 🚀
          </button>
        </form>

        <div className="checkout-summary-sidebar">
          <div className="cart-summary-card">
            <h3>Items in Order ({cart.length})</h3>
            <div className="checkout-items-preview">
              {cart.map((item) => (
                <div key={item.id} className="checkout-item-row">
                  <span className="qty-tag">{item.quantity}x</span>
                  <span className="item-name">{item.name}</span>
                  <span className="item-price">{formatCurrency(item.price * item.quantity)}</span>
                </div>
              ))}
            </div>

            <div className="summary-rows" style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1rem' }}>
              <div className="summary-row">
                <span>Subtotal</span>
                <span>{formatCurrency(subtotal)}</span>
              </div>
              <div className="summary-row">
                <span>Delivery</span>
                <span>{deliveryFee === 0 ? 'FREE' : formatCurrency(deliveryFee)}</span>
              </div>
              <div className="summary-row">
                <span>Tax (5%)</span>
                <span>{formatCurrency(tax)}</span>
              </div>
              <div className="summary-row total-row">
                <span>Grand Total</span>
                <span>{formatCurrency(grandTotal)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
