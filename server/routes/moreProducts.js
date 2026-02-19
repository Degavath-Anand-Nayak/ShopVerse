import express from "express";
import fetch from "node-fetch";
const router = express.Router();

// Merge products from multiple APIs for a larger catalog
router.get("/", async (req, res) => {
  try {
    const res1 = await fetch("https://fakestoreapi.com/products");
    const products1 = await res1.json();
    const res2 = await fetch("https://dummyjson.com/products?limit=100");
    const data2 = await res2.json();
    const products2 = data2.products.map(p => ({
      id: 1000 + p.id,
      title: p.title,
      price: p.price,
      description: p.description,
      category: p.category,
      image: Array.isArray(p.images) ? p.images[0] : p.thumbnail,
      rating: { rate: p.rating || 4.5, count: p.stock },
      quantity_available: p.stock || Math.floor(Math.random() * 15) + 5
    }));
    const allProducts = [...products1, ...products2].sort(() => Math.random() - 0.5);
    res.json(allProducts);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch more products" });
  }
});

export default router;
