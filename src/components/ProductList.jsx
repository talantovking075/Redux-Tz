import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addToCart } from '../features/cart/CartSilce';

const ProductList = () => {
  const { items } = useSelector((state) => state.products);
  const dispatch = useDispatch();

  return (
    <div style={{ border: '1px solid #ccc', padding: '10px', borderRadius: '8px' }}>
      <h3>Mahsulotlar</h3>
      {items.map((item) => (
        <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', margin: '5px 0' }}>
          <span>{item.name} (${item.price})</span>
          <button onClick={() => dispatch(addToCart(item.price))}>Qo'shish</button>
        </div>
      ))}
    </div>
  );
};

export default ProductList;