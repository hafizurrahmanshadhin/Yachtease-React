import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: [],
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const product = action.payload;
      const existingItem = state.items.find(
        (item) => item.id === product.id && item.user_id === product.user_id
      );

      if (existingItem) {
        existingItem.quantity += product.quantity || 1;
      } else {
        state.items.push({ ...product, quantity: product.quantity || 1 });
      }
    },
    removeFromCart: (state, action) => {
      const { id, user_id } = action.payload;
      state.items = state.items.filter(
        (item) => !(item.id == id && item.user_id == user_id)
      );
    },
    updateQuantity: (state, action) => {
      const { id, quantity, user_id } = action.payload;
      const item = state.items.find(
        (item) => item.id === id && item.user_id === user_id
      );
      if (item && quantity > 0) {
        item.quantity = quantity;
      }
    },
    clearCart: (state) => {
      state.items = [];
    },
  },
});

export const { addToCart, removeFromCart, updateQuantity, clearCart } =
  cartSlice.actions;

export default cartSlice.reducer;
