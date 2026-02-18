
import React from "react";
import { Link } from "react-router-dom";

export default function Success() {
  return (
    <div className="cart-container">
      <header className="header">
        <div className="header-content">
          <h1 className="logo">ShopVerse</h1>
        </div>
      </header>
      <main className="cart-content">
        <div className="empty-cart" style={{ padding: "80px 20px" }}>
          <div className="check-icon" style={{ fontSize: "80px", marginBottom: "20px" }}>✓</div>
          <h2 style={{ fontSize: "32px", marginBottom: "15px" }}>Payment Successful! 🎉</h2>
          <p style={{ fontSize: "16px", color: "#666", marginBottom: "30px" }}>
            Your order has been placed successfully. Check your email for order details.
          </p>
          <Link to="/" className="continue-shopping">Continue Shopping</Link>
        </div>
      </main>
    </div>
  );
}

