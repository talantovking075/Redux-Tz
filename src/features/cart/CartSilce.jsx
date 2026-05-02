import { createSlice } from '@reduxjs/toolkit';

const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    totalQuantity: 0,
    totalPrice: 0
  },
  reducers: {
    addToCart: (state, action) => {
      state.totalQuantity += 1;
      state.totalPrice += action.payload; 
    },
    clearCart: (state) => {
      state.totalQuantity = 0;
      state.totalPrice = 0;
    }
  }
});

export const { addToCart, clearCart } = cartSlice.actions;
export default cartSlice.reducer;