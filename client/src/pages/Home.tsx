
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../features/cart/cartSlice";
import { Link } from "react-router-dom";
import { RootState } from "../store/store";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [toastMessage, setToastMessage] = useState("");
  const dispatch = useDispatch();
  const cartItems = useSelector((state: RootState) => state.cart.items);
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => {
    axios.get("https://fakestoreapi.com/products").then(res => setProducts(res.data));
  }, []);

  const handleAddToCart = (product: any) => {
    dispatch(addToCart(product));
    setToastMessage(`${product.title.substring(0, 30)}... added to cart!`);
    setTimeout(() => setToastMessage(""), 2000);
  };

  return (
    <div className="home-container">
      {toastMessage && <div className="toast">{toastMessage}</div>}
      
      <header className="header">
        <div className="header-content">
          <h1 className="logo">ShopVerse</h1>
          <Link to="/cart" className="cart-btn">
            🛒 Cart {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
          </Link>
        </div>
      </header>

      <main className="main-content">
        <h2>Featured Products</h2>
        <p className="product-count">Showing {products.length} products</p>
        
        <div className="grid">
          {products.length === 0 ? (
            <p>Loading products...</p>
          ) : (
            products.map((p: any) => (
              <div key={p.id} className="card">
                <div className="card-image">
                  <img src={p.image} alt={p.title} />
                </div>
                <div className="card-content">
                  <h3>{p.title}</h3>
                  <p className="category">{p.category}</p>
                  <p className="rating">⭐ {(Math.random() * 2 + 3).toFixed(1)}</p>
                  <p className="price">₹{p.price.toFixed(2)}</p>
                  <button onClick={() => handleAddToCart(p)} className="add-btn">
                    + Add to Cart
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </main>
    </div>
  );
}
