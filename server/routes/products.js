import express from "express";
import fetch from "node-fetch";
const router = express.Router();

// Product inventory database (in-memory for demo)
let productInventory = {};

// Initialize inventory with random quantities on startup
const initializeInventory = async () => {
  const response = await fetch("https://fakestoreapi.com/products");
  const products = await response.json();
  products.forEach(product => {
    productInventory[product.id] = Math.floor(Math.random() * 15) + 5;
  });
};

// Expose for reset
router.initializeInventory = initializeInventory;

// Get all products with inventory
router.get("/", async (req, res) => {
  const response = await fetch("https://fakestoreapi.com/products");
  const products = await response.json();
  const productsWithInventory = products.map(product => ({
    ...product,
    quantity_available: productInventory[product.id] || Math.floor(Math.random() * 15) + 5
  }));
  res.json(productsWithInventory);
});

// Get product categories for filtering
router.get("/categories", async (req, res) => {
  const response = await fetch("https://fakestoreapi.com/products/categories");
  const categories = await response.json();
  res.json(categories);
});

// Get products by category
router.get("/category/:category", async (req, res) => {
  const response = await fetch(`https://fakestoreapi.com/products/category/${req.params.category}`);
  const products = await response.json();
  const productsWithInventory = products.map(product => ({
    ...product,
    quantity_available: productInventory[product.id] || Math.floor(Math.random() * 15) + 5
  }));
  res.json(productsWithInventory);
});

// Reset inventory
router.post("/reset-inventory", async (req, res) => {
  await initializeInventory();
  res.json({ success: true, message: "Inventory reset" });
});

// Decrement inventory when items are added to cart (simulate checkout)
router.post("/decrement-inventory", (req, res) => {
  const { items } = req.body; // [{id, quantity}]
  let outOfStock = [];
  items.forEach(({ id, quantity }) => {
    if (productInventory[id] !== undefined) {
      if (productInventory[id] < quantity) {
        outOfStock.push(id);
      } else {
        productInventory[id] -= quantity;
      }
    }
  });
  if (outOfStock.length > 0) {
    return res.status(400).json({ error: "Out of stock", outOfStock });
  }
  res.json({ success: true, productInventory });
});

// Get current inventory (for client sync)
router.get("/inventory", (req, res) => {
  res.json(productInventory);
});

export default router;
