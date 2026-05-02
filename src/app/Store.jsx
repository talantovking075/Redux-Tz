import { configureStore } from '@reduxjs/toolkit';
import productReducer from '../features/products/ProductSlice';
import cartReducer from '../features/cart/CartSilce';
import userReducer from '../features/users/UserSlice';

export const store = configureStore({
  reducer: {
    products: productReducer,
    cart: cartReducer,
    users: userReducer,
  },
});