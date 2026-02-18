
import React from "react";
import { Link } from "react-router-dom";

export default function Cancel() {
  return (
    <div className="cart-container">
      <header className="header">
        <div className="header-content">
          <h1 className="logo">ShopVerse</h1>
        </div>
      </header>
      <main className="cart-content">
        <div className="empty-cart" style={{ padding: "80px 20px" }}>
          <div style={{ fontSize: "80px", marginBottom: "20px" }}>❌</div>
          <h2 style={{ fontSize: "32px", marginBottom: "15px" }}>Payment Cancelled</h2>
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

