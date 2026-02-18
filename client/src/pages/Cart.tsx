import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "../store/store";
import { Link, useNavigate } from "react-router-dom";
import { removeFromCart, updateQuantity } from "../features/cart/cartSlice";

export default function Cart() {
  const cart = useSelector((state: RootState) => state.cart);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleQuantityChange = (itemId: number, quantity: number) => {
    if (quantity <= 0) {
      dispatch(removeFromCart(itemId));
    } else {
      dispatch(updateQuantity({ itemId, quantity }));
    }
  };

  return (
    <div className="cart-container">
      <header className="header">
        <div className="header-content">
          <Link to="/" className="back-btn">← Back</Link>
          <h1 className="logo">ShopVerse</h1>
          <div style={{width: '80px'}}></div>
        </div>
      </header>

      <main className="cart-content">
        {cart.items.length === 0 ? (
          <div className="empty-cart">
            <h2>Your cart is empty</h2>
            <Link to="/" className="continue-shopping">Continue Shopping</Link>
          </div>
        ) : (
          <div style={{display: 'flex', gap: '30px', flexWrap: 'wrap'}}>
            <div style={{flex: 1, minWidth: '300px'}}>
              <h2 style={{marginBottom: '20px'}}>Shopping Cart ({cart.items.length} items)</h2>
              <div className="cart-items">
                {cart.items.map((item: any) => (
                  <div key={item.id} className="cart-item">
                    <img src={item.image} alt={item.title} />
                    <div className="item-details">
                      <h4>{item.title}</h4>
                      <p className="item-category">{item.category}</p>
                      <p className="item-price">₹{item.price.toFixed(2)}</p>
                      <div className="quantity-control">
                        <button onClick={() => handleQuantityChange(item.id, item.quantity - 1)} className="qty-btn">−</button>
                        <span className="qty-display">{item.quantity}</span>
                        <button onClick={() => handleQuantityChange(item.id, item.quantity + 1)} className="qty-btn">+</button>
                      </div>
                    </div>
                    <div className="item-total">
                      <p className="total-price">₹{(item.price * item.quantity).toFixed(2)}</p>
                      <button onClick={() => dispatch(removeFromCart(item.id))} className="remove-btn">Remove</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div style={{width: '350px'}}>
              <div className="cart-summary">
                <h3>Order Summary</h3>
                <div className="summary-row">
                  <span>Subtotal:</span>
                  <span>₹{cart.totalPrice.toFixed(2)}</span>
                </div>
                <div className="summary-row">
                  <span>Shipping:</span>
                  <span className="free">FREE</span>
                </div>
                <div className="summary-row">
                  <span>Tax:</span>
                  <span>₹{(cart.totalPrice * 0.08).toFixed(2)}</span>
                </div>
                <hr />
                <div className="summary-row total">
                  <span>Total:</span>
                  <span>₹{(cart.totalPrice * 1.08).toFixed(2)}</span>
                </div>
                <button onClick={() => navigate("/checkout")} className="checkout-btn">Proceed to Checkout</button>
                <Link to="/" className="continue-shopping">Continue Shopping</Link>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
