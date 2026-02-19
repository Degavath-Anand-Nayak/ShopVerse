
import React from "react";
import { Link } from "react-router-dom";

export default function Cancel() {
  return (
    <div className="cart-container">
      <header className="header" style={{ background: 'linear-gradient(135deg, #e74c3c 0%, #c0392b 100%)', color: 'white', boxShadow: '0 4px 12px rgba(231, 76, 60, 0.3)' }}>
        <div className="header-content">
          <h1 className="logo" style={{ fontSize: 28, fontWeight: 800 }}>🛒 Quickart</h1>
        </div>
      </header>
      <main className="cart-content">
        <div className="empty-cart" style={{ padding: "80px 20px" }}>
          <div style={{ fontSize: "80px", marginBottom: "20px" }}>❌</div>
          <h2 style={{ fontSize: "32px", marginBottom: "15px", color: '#e74c3c' }}>Payment Cancelled</h2>
          <p style={{ fontSize: "16px", color: "#666", marginBottom: "30px" }}>
            Your payment was not completed. You can try again or continue shopping.
          </p>
          <Link to="/cart" className="continue-shopping">Back to Cart</Link>
          <Link to="/" className="continue-shopping" style={{ marginTop: "10px", display: "block" }}>Continue Shopping</Link>
        </div>
      </main>
    </div>
  );
}

