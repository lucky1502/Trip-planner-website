import React, { useState } from 'react';
import '../styles/components.css';

export default function PaymentForm({ amount, onSubmit, onCancel }) {
  const [formData, setFormData] = useState({
    cardName: '',
    cardNumber: '',
    expiryDate: '',
    cvv: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    let processedValue = value;

    // Format card number
    if (name === 'cardNumber') {
      processedValue = value.replace(/\s/g, '').replace(/(\d{4})/g, '$1 ').trim();
    }

    // Format expiry date
    if (name === 'expiryDate') {
      processedValue = value.replace(/(\d{2})/g, '$1/').replace(/\/$/, '');
    }

    // Limit CVV to 3-4 digits
    if (name === 'cvv') {
      processedValue = value.slice(0, 4);
    }

    setFormData(prev => ({
      ...prev,
      [name]: processedValue
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Basic validation
    if (!formData.cardName || !formData.cardNumber || !formData.expiryDate || !formData.cvv) {
      alert('Please fill all payment details');
      return;
    }

    if (formData.cardNumber.replace(/\s/g, '').length !== 16) {
      alert('Please enter a valid 16-digit card number');
      return;
    }

    onSubmit(formData);
  };

  return (
    <div className="payment-form-container">
      <div className="payment-form">
        <h3>Payment Details</h3>
        
        <div className="payment-amount">
          <p>Amount to Pay: <strong>${amount}</strong></p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="cardName">Cardholder Name</label>
            <input
              type="text"
              id="cardName"
              name="cardName"
              value={formData.cardName}
              onChange={handleChange}
              placeholder="John Doe"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="cardNumber">Card Number</label>
            <input
              type="text"
              id="cardNumber"
              name="cardNumber"
              value={formData.cardNumber}
              onChange={handleChange}
              placeholder="1234 5678 9012 3456"
              maxLength="19"
              required
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="expiryDate">Expiry Date</label>
              <input
                type="text"
                id="expiryDate"
                name="expiryDate"
                value={formData.expiryDate}
                onChange={handleChange}
                placeholder="MM/YY"
                maxLength="5"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="cvv">CVV</label>
              <input
                type="password"
                id="cvv"
                name="cvv"
                value={formData.cvv}
                onChange={handleChange}
                placeholder="123"
                maxLength="4"
                required
              />
            </div>
          </div>

          <div className="form-buttons">
            <button type="submit" className="pay-button">
              Pay ${amount}
            </button>
            {onCancel && (
              <button type="button" className="cancel-button" onClick={onCancel}>
                Cancel
              </button>
            )}
          </div>
        </form>

        <p className="payment-disclaimer">
          💳 Your payment information is secure and encrypted
        </p>
      </div>
    </div>
  );
}
