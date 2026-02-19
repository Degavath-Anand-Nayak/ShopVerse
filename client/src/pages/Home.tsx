import React, { useEffect, useState, useMemo } from "react";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../features/cart/cartSlice";
import { Link } from "react-router-dom";
import { RootState } from "../store/store";

interface Product {
  id: number;
  title: string;
  price: number;
  image: string;
  category: string;
  rating?: { rate: number };
  quantity_available: number;
  deliveryTime?: "15min" | "30min" | "1hour";
}

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [maxPrice, setMaxPrice] = useState<number>(500);
  const [searchTerm, setSearchTerm] = useState("");
  const [toastMessage, setToastMessage] = useState("");
  const [deliveryTime, setDeliveryTime] = useState<"all" | "15min" | "30min" | "1hour">("all");
  const [cartQuantities, setCartQuantities] = useState<{ [key: number]: number }>({});

  const dispatch = useDispatch();
  const cartItems = useSelector((state: RootState) => state.cart.items);
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  // Fetch products and categories
  useEffect(() => {
    Promise.all([
      axios.get("http://localhost:5050/api/more-products"),
      axios.get("http://localhost:5050/api/products/categories")
    ])
      .then(([productsRes, categoriesRes]) => {
        // Add random delivery times to products
        const productsWithDelivery = productsRes.data.map((p: Product) => ({
          ...p,
          deliveryTime: ["15min", "30min", "1hour"][Math.floor(Math.random() * 3)] as "15min" | "30min" | "1hour"
        }));
        setProducts(productsWithDelivery);
        setCategories(categoriesRes.data);
        console.log("Products fetched:", productsRes.data.length, "items");
      })
      .catch(err => {
        console.error("Error fetching data:", err);
      });

    // Reset inventory on page load
    axios.post("http://localhost:5050/api/products/reset-inventory").catch(err => console.error(err));
  }, []);

  // Filter and search products
  const filteredProducts = useMemo(() => {
    return products
      .filter(p => {
        const categoryMatch = selectedCategory === "all" || p.category === selectedCategory;
        const priceMatch = p.price <= maxPrice;
        const searchMatch = p.title.toLowerCase().includes(searchTerm.toLowerCase());
        const deliveryMatch = deliveryTime === "all" || p.deliveryTime === deliveryTime;
        return categoryMatch && priceMatch && searchMatch && deliveryMatch;
      })
      .sort((a, b) => a.price - b.price);
  }, [products, selectedCategory, maxPrice, searchTerm, deliveryTime]);

  const handleAddToCart = (product: Product, quantity: number = 1) => {
    const cartedItem = cartItems.find(item => item.id === product.id);
    const currentQuantityInCart = cartedItem ? cartedItem.quantity : 0;

    if (currentQuantityInCart + quantity > product.quantity_available) {
      setToastMessage("Not enough quantity available");
      setTimeout(() => setToastMessage(""), 3000);
      return;
    }

    for (let i = 0; i < quantity; i++) {
      dispatch(addToCart({
        ...product,
        rating: product.rating?.rate || 4.5
      }));
    }

    setToastMessage(`Added to cart!`);
    setTimeout(() => setToastMessage(""), 2000);
  };

  const handleIncrementCart = (product: Product) => {
    const cartedItem = cartItems.find(item => item.id === product.id);
    const currentQuantityInCart = cartedItem ? cartedItem.quantity : 0;

    if (currentQuantityInCart + 1 > product.quantity_available) {
      setToastMessage("Not enough quantity available");
      setTimeout(() => setToastMessage(""), 3000);
      return;
    }

    dispatch(addToCart({
      ...product,
      rating: product.rating?.rate || 4.5
    }));
  };

  const handleDecrementCart = (product: Product) => {
    const cartedItem = cartItems.find(item => item.id === product.id);
    if (cartedItem && cartedItem.quantity > 0) {
      // This would require a new Redux action, so we'll handle it via the cart page
    }
  };

  const getAvailableQuantity = (product: Product): number => {
    const cartedItem = cartItems.find(item => item.id === product.id);
    return product.quantity_available - (cartedItem?.quantity || 0);
  };

  const isOutOfStock = (product: Product): boolean => {
    return getAvailableQuantity(product) <= 0;
  };

  return (
    <div className="home-container">
      {toastMessage && <div className="toast">{toastMessage}</div>}

      <header className="header" style={{ background: 'linear-gradient(135deg, #00b4db 0%, #0083b0 100%)', color: 'white', boxShadow: '0 4px 12px rgba(0, 180, 219, 0.3)' }}>
        <div className="header-content">
          <h1 className="logo" style={{ fontSize: 28, fontWeight: 800, letterSpacing: '-0.5px' }}>🛒 Quickart</h1>
          <Link to="/cart" className="cart-btn" style={{ background: '#0068a8', color: 'white', fontSize: 16, display: 'flex', alignItems: 'center', gap: '6px', padding: '10px 16px', borderRadius: '6px', fontWeight: 600 }}>
            🛒 Cart {totalItems > 0 && <span className="cart-badge" style={{ background: '#ff6b6b', borderRadius: '50%', color: 'white', fontSize: '12px', padding: '2px 6px', fontWeight: 700 }}>{totalItems}</span>}
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section style={{
        background: 'linear-gradient(135deg, #e63946 0%, #f1a208 50%, #ffb703 100%)',
        padding: '50px 20px',
        textAlign: 'center',
        marginBottom: 30,
        borderRadius: 12,
        color: 'white',
        boxShadow: '0 8px 24px rgba(230, 57, 70, 0.3)'
      }}>
        <div style={{ fontSize: 56, marginBottom: 10 }}>⚡</div>
        <h2 style={{ fontSize: 42, marginBottom: 12, fontWeight: 800, textShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>QuickCart</h2>
        <p style={{ fontSize: 20, marginBottom: 12, fontWeight: 600 }}>Ultra-Fast Delivery in Minutes!</p>
        <p style={{ fontSize: 16, marginBottom: 8, lineHeight: 1.6 }}>Get your essentials delivered to your doorstep in 15 min, 30 min, or 1 hour. Shop from thousands of products with best prices and secure checkout.</p>
        <p style={{ fontSize: 14, fontWeight: 500, opacity: 0.95 }}>✓ Lightning-Fast Delivery  ✓ Trusted Sellers  ✓ Secure Payments  ✓ 24/7 Support</p>
      </section>

      <main className="main-content">
        <div className="filters-section">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18 }}>
            <h2 style={{ fontSize: 26, color: '#333', fontWeight: 700 }}>Products</h2>
            <span className="filter-info" style={{ fontWeight: 600, color: 'white', background: '#00b4db', border: '1px solid #0083b0', borderRadius: 6, padding: '6px 12px' }}>
              {filteredProducts.length} items
            </span>
          </div>

          {/* Delivery Filter Tabs */}
          <div style={{ display: 'flex', gap: 12, marginBottom: 18, flexWrap: 'wrap' }}>
            <button
              onClick={() => setDeliveryTime("all")}
              style={{
                padding: '8px 16px',
                border: deliveryTime === "all" ? '2px solid #00b4db' : '1px solid #ddd',
                background: deliveryTime === "all" ? '#00b4db' : 'white',
                color: deliveryTime === "all" ? 'white' : '#333',
                borderRadius: 6,
                cursor: 'pointer',
                fontWeight: 600,
                transition: 'all 0.2s'
              }}
            >
              All Delivery
            </button>
            <button
              onClick={() => setDeliveryTime("15min")}
              style={{
                padding: '8px 16px',
                border: deliveryTime === "15min" ? '2px solid #00b4db' : '1px solid #ddd',
                background: deliveryTime === "15min" ? '#00b4db' : 'white',
                color: deliveryTime === "15min" ? 'white' : '#333',
                borderRadius: 6,
                cursor: 'pointer',
                fontWeight: 600,
                transition: 'all 0.2s'
              }}
            >
              🚀 Express (15 min)
            </button>
            <button
              onClick={() => setDeliveryTime("30min")}
              style={{
                padding: '8px 16px',
                border: deliveryTime === "30min" ? '2px solid #00b4db' : '1px solid #ddd',
                background: deliveryTime === "30min" ? '#00b4db' : 'white',
                color: deliveryTime === "30min" ? 'white' : '#333',
                borderRadius: 6,
                cursor: 'pointer',
                fontWeight: 600,
                transition: 'all 0.2s'
              }}
            >
              📦 Fast (30 min)
            </button>
            <button
              onClick={() => setDeliveryTime("1hour")}
              style={{
                padding: '8px 16px',
                border: deliveryTime === "1hour" ? '2px solid #00b4db' : '1px solid #ddd',
                background: deliveryTime === "1hour" ? '#00b4db' : 'white',
                color: deliveryTime === "1hour" ? 'white' : '#333',
                borderRadius: 6,
                cursor: 'pointer',
                fontWeight: 600,
                transition: 'all 0.2s'
              }}
            >
              🛒 Standard (1 hour)
            </button>
          </div>

          <div className="filters-container" style={{ marginBottom: 18, background: '#f9f9f9' }}>
            <div className="filter-group">
              <label>Category</label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="filter-select"
              >
                <option value="all">All Categories</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat.charAt(0).toUpperCase() + cat.slice(1)}
                  </option>
                ))}
              </select>
            </div>

            <div className="filter-group">
              <label>Max Price: <span style={{ color: '#00b4db', fontWeight: 700 }}>₹{(maxPrice * 30).toLocaleString()}</span></label>
              <input
                type="range"
                min="0"
                max="1000"
                value={maxPrice}
                onChange={(e) => setMaxPrice(parseInt(e.target.value))}
                className="filter-range"
                style={{ accentColor: '#00b4db' }}
              />
            </div>

            <div className="filter-group" style={{ flex: 1 }}>
              <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
                style={{ background: 'white', border: '1px solid #ddd', fontSize: 14 }}
              />
            </div>
          </div>
        </div>

        <div className="grid">
          {filteredProducts.length === 0 ? (
            <div className="no-products">
              <p>😞 No products found. Try adjusting your filters!</p>
            </div>
          ) : (
            filteredProducts.map((p: Product) => {
              const availableQty = getAvailableQuantity(p);
              const isOut = isOutOfStock(p);
              const cartedItem = cartItems.find(item => item.id === p.id);
              const cartedQty = cartedItem ? cartedItem.quantity : 0;

              return (
                <div key={p.id} className={`card ${isOut ? "out-of-stock" : ""}`} style={{ border: '1px solid #ddd', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}>
                  <div className="card-image" style={{ background: '#f5f5f5', borderBottom: '1px solid #ddd', position: 'relative' }}>
                    <img src={p.image} alt={p.title} style={{ maxHeight: 140, objectFit: 'contain' }} />
                    {isOut && <div className="stock-overlay">Out of Stock</div>}
                    {availableQty > 0 && availableQty <= 5 && (
                      <div className="stock-badge" style={{ background: '#ff6b6b', color: 'white', fontWeight: 700 }}>Only {availableQty} left!</div>
                    )}
                  </div>
                  <div className="card-content">
                    <h3 style={{ fontSize: 14, fontWeight: 600, color: '#232f3e', minHeight: 44 }}>{p.title}</h3>
                    <p className="category" style={{ color: '#666', fontWeight: 400, textTransform: 'capitalize', fontSize: 12 }}>{p.category}</p>
                    <p className="price" style={{ color: '#00b4db', fontWeight: 700, fontSize: 18 }}>₹{(p.price * 30).toFixed(0)}</p>
                    <p className="delivery" style={{ color: '#0083b0', fontWeight: 700, fontSize: 12, marginBottom: 8 }}>🛵 Delivery: {p.deliveryTime === "15min" ? "15 mins" : p.deliveryTime === "30min" ? "30 mins" : "1 hour"}</p>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12, fontSize: 12, color: '#666' }}>
                      <span>★ {p.rating?.rate?.toFixed(1) || "4.5"}</span>
                      <span>{availableQty} available</span>
                    </div>

                    {!isOut ? (
                      <div style={{ display: 'flex', gap: 6, marginTop: 12 }}>
                        {cartedQty > 0 ? (
                          <>
                            <button
                              onClick={() => handleIncrementCart(p)}
                              style={{
                                flex: 1,
                                padding: '10px',
                                background: '#00b4db',
                                color: 'white',
                                border: 'none',
                                borderRadius: 4,
                                fontWeight: 600,
                                cursor: 'pointer',
                                fontSize: 14
                              }}
                            >
                              + {cartedQty}
                            </button>
                            <Link to="/cart" style={{ flex: 1 }}>
                              <button
                                style={{
                                  width: '100%',
                                  padding: '10px',
                                  background: '#f0f2f5',
                                  color: '#333',
                                  border: '1px solid #ddd',
                                  borderRadius: 4,
                                  fontWeight: 600,
                                  cursor: 'pointer',
                                  fontSize: 14
                                }}
                              >
                                View
                              </button>
                            </Link>
                          </>
                        ) : (
                          <button
                            onClick={() => handleAddToCart(p, 1)}
                            style={{
                              width: '100%',
                              padding: '10px',
                              background: '#00b4db',
                              color: 'white',
                              border: 'none',
                              borderRadius: 4,
                              fontWeight: 600,
                              cursor: 'pointer',
                              fontSize: 14
                            }}
                          >
                            + Add
                          </button>
                        )}
                      </div>
                    ) : (
                      <div style={{ position: 'relative' }}>
                        <button style={{ width: '100%', padding: '10px', background: '#ccc', color: '#666', border: 'none', borderRadius: 4, fontWeight: 600, cursor: 'not-allowed' }} disabled>
                          —
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </main>
    </div>
  );
}
