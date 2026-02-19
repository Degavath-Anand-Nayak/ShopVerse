import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "../store/store";
import { clearCart } from "../features/cart/cartSlice";
import { useNavigate } from "react-router-dom";

export default function Checkout() {
  const cart = useSelector((state: RootState) => state.cart);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [step, setStep] = useState<"address" | "payment" | "confirmation">("address");
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    zipCode: "",
    cardNumber: "",
    expiryDate: "",
    cvv: ""
  });

  const [orderData, setOrderData] = useState({
    id: "",
    date: "",
    deliveryDate: "",
    total: 0
  });

  if (cart.items.length === 0) {
    return (
      <div className="cart-container">
        <header className="header">
          <div className="header-content">
            <h1 className="logo">ShopVerse</h1>
          </div>
        </header>
        <main className="cart-content">
          <div className="empty-cart">
            <h2>Your cart is empty</h2>
            <button onClick={() => navigate("/")} className="continue-shopping">
              Continue Shopping
            </button>
          </div>
        </main>
      </div>
    );
  }

  const handleAddressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleAddressSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.firstName && formData.lastName && formData.address && formData.city && formData.state && formData.zipCode) {
      setStep("payment");
    } else {
      alert("Please fill all fields");
    }
  };

  const handlePaymentChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.cardNumber && formData.expiryDate && formData.cvv) {
      // Simulate payment processing
      const today = new Date();
      
      // Calculate delivery date based on fastest product in cart
      let deliveryMinutes = 120; // default to 2 hours
      
      for (const item of cart.items) {
        if (item.deliveryTime === "15min") {
          deliveryMinutes = Math.min(deliveryMinutes, 15);
        } else if (item.deliveryTime === "30min") {
          deliveryMinutes = Math.min(deliveryMinutes, 30);
        } else if (item.deliveryTime === "1hour") {
          deliveryMinutes = Math.min(deliveryMinutes, 60);
        }
      }
      
      const deliveryDate = new Date(today.getTime() + deliveryMinutes * 60 * 1000);

      const timeOptions: any = { hour: '2-digit', minute: '2-digit', hour12: true };
      const deliveryTimeStr = deliveryDate.toLocaleTimeString('en-US', timeOptions);
      const orderId = `ORD-${Date.now()}`;
      
      setOrderData({
        id: orderId,
        date: today.toLocaleDateString('en-IN'),
        deliveryDate: `By ${deliveryTimeStr} Today`,
        total: cart.totalPrice
      });

      setStep("confirmation");
    } else {
      alert("Please fill all payment details");
    }
  };

  const handleConfirmation = () => {
    dispatch(clearCart());
    navigate("/success");
  };

  return (
    <div className="cart-container">
      <header className="header" style={{ background: 'linear-gradient(135deg, #00b4db 0%, #0083b0 100%)', color: 'white', boxShadow: '0 4px 12px rgba(0, 180, 219, 0.3)' }}>
        <div className="header-content">
          <button onClick={() => navigate(-1)} className="back-btn" style={{ color: 'white', fontWeight: 600 }}>← Back</button>
          <h1 className="logo" style={{ fontSize: 24, fontWeight: 800 }}>🛒 Quickart</h1>
          <div style={{ width: "80px" }}></div>
        </div>
      </header>

      <main className="checkout-content">
        <div className="checkout-steps">
          <div className={`step ${step === "address" ? "active" : ""} ${step !== "address" ? "completed" : ""}`} style={{ color: step === "address" ? '#00b4db' : '#999' }}>
            <div className="step-number" style={{ background: step === "address" ? '#00b4db' : '#ccc', color: 'white' }}>1</div>
            <div className="step-label">Delivery</div>
          </div>
          <div className="step-line" style={{ background: step !== "address" ? '#00b4db' : '#ddd' }}></div>
          <div className={`step ${step === "payment" ? "active" : ""} ${step === "confirmation" ? "completed" : ""}`} style={{ color: step === "payment" ? '#00b4db' : '#999' }}>
            <div className="step-number" style={{ background: step === "payment" ? '#00b4db' : step === "confirmation" ? '#2ecc71' : '#ccc', color: 'white' }}>2</div>
            <div className="step-label">Payment</div>
          </div>
          <div className="step-line" style={{ background: step === "confirmation" ? '#00b4db' : '#ddd' }}></div>
          <div className={`step ${step === "confirmation" ? "active" : ""}`} style={{ color: step === "confirmation" ? '#2ecc71' : '#999' }}>
            <div className="step-number" style={{ background: step === "confirmation" ? '#2ecc71' : '#ccc', color: 'white' }}>3</div>
            <div className="step-label">Confirm</div>
          </div>
        </div>

        <div className="checkout-container">
          {step === "address" && (
            <form onSubmit={handleAddressSubmit} className="form-section">
              <h2>📍 Delivery Address</h2>
              <div className="form-row">
                <div className="form-group">
                  <label>First Name *</label>
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleAddressChange}
                    placeholder="Enter your first name"
                  />
                </div>
                <div className="form-group">
                  <label>Last Name *</label>
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleAddressChange}
                    placeholder="Enter your last name"
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Email *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleAddressChange}
                    placeholder="Enter your email address"
                  />
                </div>
                <div className="form-group">
                  <label>Phone *</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleAddressChange}
                    placeholder="Enter your phone number"
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Address *</label>
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleAddressChange}
                  placeholder="Enter your street address"
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>City *</label>
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleAddressChange}
                    placeholder="Enter your city"
                  />
                </div>
                <div className="form-group">
                  <label>State *</label>
                  <input
                    type="text"
                    name="state"
                    value={formData.state}
                    onChange={handleAddressChange}
                    placeholder="Enter your state/region"
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Pin Code *</label>
                <input
                  type="text"
                  name="zipCode"
                  value={formData.zipCode}
                  onChange={handleAddressChange}
                  placeholder="Enter your postal code"
                />
              </div>

              <button type="submit" className="btn-primary" style={{ background: '#00b4db', border: 'none' }}>
                Continue to Payment →
              </button>
            </form>
          )}

          {step === "payment" && (
            <form onSubmit={handlePaymentSubmit} className="form-section">
              <h2>💳 Payment Information</h2>

              <div className="form-group">
                <label>Card Number *</label>
                <input
                  type="text"
                  name="cardNumber"
                  value={formData.cardNumber}
                  onChange={handlePaymentChange}
                  placeholder="Enter 16-digit card number"
                  maxLength={19}
                />
                <p className="hint">Test card: 4111 1111 1111 1111</p>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Expiry Date *</label>
                  <input
                    type="text"
                    name="expiryDate"
                    value={formData.expiryDate}
                    onChange={handlePaymentChange}
                    placeholder="MM/YY e.g., 12/25"
                    maxLength={5}
                  />
                </div>
                <div className="form-group">
                  <label>CVV *</label>
                  <input
                    type="text"
                    name="cvv"
                    value={formData.cvv}
                    onChange={handlePaymentChange}
                    placeholder="Enter 3-digit CVV"
                    maxLength={3}
                  />
                </div>
              </div>

              <div className="order-summary">
                <h3>Order Summary</h3>
                <div className="summary-row">
                  <span>Subtotal ({cart.items.reduce((sum, item) => sum + item.quantity, 0)} items)</span>
                  <span>₹{(cart.totalPrice * 30).toFixed(0)}</span>
                </div>
                <div className="summary-row">
                  <span>Shipping</span>
                  <span className="free">FREE</span>
                </div>
                <div className="summary-row">
                  <span>Tax (8%)</span>
                  <span>₹{(cart.totalPrice * 0.08 * 30).toFixed(0)}</span>
                </div>
                <hr />
                <div className="summary-row total">
                  <span>Total</span>
                  <span>₹{(cart.totalPrice * 1.08 * 30).toFixed(0)}</span>
                </div>
              </div>

              <div className="form-actions">
                <button type="button" onClick={() => setStep("address")} className="btn-secondary" style={{ border: '2px solid #ddd' }}>
                  ← Back to Delivery
                </button>
                <button type="submit" className="btn-primary" style={{ background: '#00b4db', border: 'none' }}>
                  Complete Payment →
                </button>
              </div>
            </form>
          )}

          {step === "confirmation" && (
            <div className="confirmation-section">
              <div className="confirmation-header">
                <div className="check-icon">✓</div>
                <h2>Order Confirmed! 🎉</h2>
                <p>Your order has been placed successfully</p>
              </div>

              <div className="order-details">
                <div className="detail-card">
                  <h3>📦 Order Details</h3>
                  <div className="detail-row">
                    <span>Order ID:</span>
                    <span className="highlight">{orderData.id}</span>
                  </div>
                  <div className="detail-row">
                    <span>Order Date:</span>
                    <span>{orderData.date}</span>
                  </div>
                  <div className="detail-row">
                    <span>Total Amount:</span>
                    <span className="price">₹{(orderData.total * 30 * 1.08).toFixed(0)}</span>
                  </div>
                </div>

                <div className="detail-card">
                  <h3>🚚 Delivery Information</h3>
                  <div className="detail-row">
                    <span>Name:</span>
                    <span>{formData.firstName} {formData.lastName}</span>
                  </div>
                  <div className="detail-row">
                    <span>Delivery Address:</span>
                    <span>{formData.address}, {formData.city}, {formData.state} {formData.zipCode}</span>
                  </div>
                  <div className="detail-row">
                    <span>Expected Delivery:</span>
                    <span className="delivery-date">🛵 {orderData.deliveryDate}</span>
                  </div>
                  <div className="detail-row">
                    <span>Contact:</span>
                    <span>{formData.email}</span>
                  </div>
                </div>

                <div className="detail-card">
                  <h3>📋 Items Ordered</h3>
                  {cart.items.map((item: any) => (
                    <div key={item.id} className="item-row">
                      <span>{item.title.substring(0, 50)}... × {item.quantity}</span>
                      <span>₹{(item.price * item.quantity * 30).toFixed(0)}</span>
                    </div>
                  ))}
                </div>

                <div className="info-box">
                  <p>✅ Your order has been confirmed! A confirmation email will be sent to you shortly.</p>
                  <p>📱 You can track your order in real-time from your account dashboard.</p>
                  <p>🚚 Relax, your order is being processed and will be delivered soon!</p>
                </div>

                <button onClick={handleConfirmation} className="btn-primary btn-large" style={{ background: '#2ecc71', border: 'none' }}>
                  🛒 Continue Shopping
                </button>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
