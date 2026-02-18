
import { createSlice } from "@reduxjs/toolkit";

interface CartItem {
  id: number;
  title: string;
  price: number;
  image: string;
  category: string;
  quantity: number;
}

interface CartState {
  items: CartItem[];
  totalPrice: number;
}

const initialState: CartState = { items: [], totalPrice: 0 };

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart(state, action) {
      const product = action.payload;
      const existingItem = state.items.find((item) => item.id === product.id);

      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.items.push({
          ...product,
          quantity: 1
        });
      }
      state.totalPrice += product.price;
    },
    removeFromCart(state, action) {
      const itemId = action.payload;
      const item = state.items.find((i) => i.id === itemId);
      if (item) {
        state.totalPrice -= item.price * item.quantity;
        state.items = state.items.filter((i) => i.id !== itemId);
      }
    },
    updateQuantity(state, action) {
      const { itemId, quantity } = action.payload;
      const item = state.items.find((i) => i.id === itemId);
      if (item) {
        const diff = quantity - item.quantity;
        state.totalPrice += item.price * diff;
        item.quantity = quantity;
      }
    },
    clearCart(state) {
      state.items = [];
      state.totalPrice = 0;
    }
  }
});

export const { addToCart, removeFromCart, updateQuantity, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
