
import React from "react";
import { Link } from "react-router-dom";

export default function Success() {
  return (
    <div className="cart-container">
      <header className="header" style={{ background: 'linear-gradient(135deg, #2ecc71 0%, #27ae60 100%)', color: 'white', boxShadow: '0 4px 12px rgba(46, 204, 113, 0.3)' }}>
        <div className="header-content">
          <h1 className="logo" style={{ fontSize: 28, fontWeight: 800 }}>✓ Quickart</h1>
        </div>
      </header>
      <main className="cart-content">
        <div className="empty-cart" style={{ padding: "80px 20px" }}>
          <div className="check-icon" style={{ fontSize: "80px", marginBottom: "20px" }}>✓</div>
          <h2 style={{ fontSize: "32px", marginBottom: "15px", color: '#2ecc71' }}>Payment Successful! 🎉</h2>
          <p style={{ fontSize: "16px", color: "#666", marginBottom: "30px" }}>
            Your order has been placed successfully. Check your email for order details.
          </p>
          <Link to="/" className="continue-shopping">Continue Shopping</Link>
        </div>
      </main>
    </div>
  );
}

