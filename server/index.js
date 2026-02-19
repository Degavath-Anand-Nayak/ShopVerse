
import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import productsRouter from "./routes/products.js";
import moreProductsRouter from "./routes/moreProducts.js";
import checkoutRouter from "./routes/checkout.js";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

// Mount routers
app.use("/api/products", productsRouter);
app.use("/api/more-products", moreProductsRouter);
app.use("/api", checkoutRouter);

// Ensure only one app.listen call exists
app.listen(5050, () => console.log("Server running on port 5050"));

