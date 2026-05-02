import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { clearCart } from '../features/cart/CartSilce';

const CartStatus = () => {
  const { totalQuantity, totalPrice } = useSelector((state) => state.cart);
  const dispatch = useDispatch();

  return (
    <div style={{ border: '1px solid #ccc', padding: '10px', borderRadius: '8px', background: '#f0f0f0' }}>
      <h3>Savat</h3>
      <p>Soni: <b>{totalQuantity} ta</b></p>
      <p>Jami: <b>${totalPrice}</b></p>
      <button onClick={() => dispatch(clearCart())} style={{ background: 'red', color: 'white' }}>
        Tozalash
      </button>
    </div>
  );
};

export default CartStatus;