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
      const deliveryDate = new Date(today.getTime() + 2 * 24 * 60 * 60 * 1000);
      
      const orderId = `ORD-${Date.now()}`;
      setOrderData({
        id: orderId,
        date: today.toLocaleDateString(),
        deliveryDate: deliveryDate.toLocaleDateString(),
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
      <header className="header">
        <div className="header-content">
          <button onClick={() => navigate(-1)} className="back-btn">← Back</button>
          <h1 className="logo">Checkout</h1>
          <div style={{ width: "80px" }}></div>
        </div>
      </header>

      <main className="checkout-content">
        <div className="checkout-steps">
          <div className={`step ₹{step === "address" ? "active" : ""} ₹{step !== "address" ? "completed" : ""}`}>
            <div className="step-number">1</div>
            <div className="step-label">Address</div>
          </div>
          <div className="step-line"></div>
          <div className={`step ₹{step === "payment" ? "active" : ""} ₹{step === "confirmation" ? "completed" : ""}`}>
            <div className="step-number">2</div>
            <div className="step-label">Payment</div>
          </div>
          <div className="step-line"></div>
          <div className={`step ₹{step === "confirmation" ? "active" : ""}`}>
            <div className="step-number">3</div>
            <div className="step-label">Confirm</div>
          </div>
        </div>

        <div className="checkout-container">
          {step === "address" && (
            <form onSubmit={handleAddressSubmit} className="form-section">
              <h2>Delivery Address</h2>
              <div className="form-row">
                <div className="form-group">
                  <label>First Name *</label>
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleAddressChange}
                    placeholder="Anand"
                  />
                </div>
                <div className="form-group">
                  <label>Last Name *</label>
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleAddressChange}
                    placeholder="nayak"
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
                    placeholder="anand@example.com"
                  />
                </div>
                <div className="form-group">
                  <label>Phone *</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleAddressChange}
                    placeholder="+91 98765 43210"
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
                  placeholder="Enter Fully Address with Street, Building, etc."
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
                    placeholder="Bangalore"
                  />
                </div>
                <div className="form-group">
                  <label>State *</label>
                  <input
                    type="text"
                    name="state"
                    value={formData.state}
                    onChange={handleAddressChange}
                    placeholder="Karnataka"
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Zip Code *</label>
                <input
                  type="text"
                  name="zipCode"
                  value={formData.zipCode}
                  onChange={handleAddressChange}
                  placeholder="Pincode"
                />
              </div>

              <button type="submit" className="btn-primary">
                Continue to Payment →
              </button>
            </form>
          )}

          {step === "payment" && (
            <form onSubmit={handlePaymentSubmit} className="form-section">
              <h2>Payment Information</h2>
              
              <div className="form-group">
                <label>Card Number *</label>
                <input
                  type="text"
                  name="cardNumber"
                  value={formData.cardNumber}
                  onChange={handlePaymentChange}
                  placeholder="1234 5678 9012 3456"
                  maxLength="19"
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
                    placeholder="MM/YY"
                    maxLength="5"
                  />
                </div>
                <div className="form-group">
                  <label>CVV *</label>
                  <input
                    type="text"
                    name="cvv"
                    value={formData.cvv}
                    onChange={handlePaymentChange}
                    placeholder="123"
                    maxLength="3"
                  />
                </div>
              </div>

              <div className="order-summary">
                <h3>Order Summary</h3>
                <div className="summary-row">
                  <span>{cart.items.reduce((sum, item) => sum + item.quantity, 0)} items</span>
                  <span>₹{cart.totalPrice.toFixed(2)}</span>
                </div>
                <div className="summary-row">
                  <span>Shipping</span>
                  <span className="free">FREE</span>
                </div>
                <hr />
                <div className="summary-row total">
                  <span>Total</span>
                  <span>₹{cart.totalPrice.toFixed(2)}</span>
                </div>
              </div>

              <div className="form-actions">
                <button type="button" onClick={() => setStep("address")} className="btn-secondary">
                  ← Back to Address
                </button>
                <button type="submit" className="btn-primary">
                  Complete Payment →
                </button>
              </div>
            </form>
          )}

          {step === "confirmation" && (
            <div className="confirmation-section">
              <div className="confirmation-header">
                <div className="check-icon">✓</div>
                <h2>Order Confirmed!</h2>
                <p>Thank you for your purchase</p>
              </div>

              <div className="order-details">
                <div className="detail-card">
                  <h3>Order Details</h3>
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
                    <span className="price">₹{orderData.total.toFixed(2)}</span>
                  </div>
                </div>

                <div className="detail-card">
                  <h3>Delivery Information</h3>
                  <div className="detail-row">
                    <span>Delivery Address:</span>
                    <span>{formData.address}, {formData.city}, {formData.state} {formData.zipCode}</span>
                  </div>
                  <div className="detail-row">
                    <span>Estimated Delivery:</span>
                    <span className="delivery-date">{orderData.deliveryDate}</span>
                  </div>
                  <div className="detail-row">
                    <span>Contact:</span>
                    <span>{formData.email}</span>
                  </div>
                </div>

                <div className="detail-card">
                  <h3>Items Ordered</h3>
                  {cart.items.map((item) => (
                    <div key={item.id} className="item-row">
                      <span>{item.title.substring(0, 50)}... × {item.quantity}</span>
                      <span>₹{(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>

                <button onClick={handleConfirmation} className="btn-primary btn-large">
                  Continue Shopping
                </button>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
