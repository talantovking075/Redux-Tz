import { createSlice } from '@reduxjs/toolkit';

const productSlice = createSlice({
  name: 'products',
  initialState: {
    items: [
      { id: 1, name: "iPhone 15", price: 1200 },
      { id: 2, name: "MacBook Air", price: 1500 }
    ]
  },
  reducers: {
    addProduct: (state, action) => {
      state.items.push(action.payload);
    }
  }
});

export const { addProduct } = productSlice.actions;
export default productSlice.reducer;