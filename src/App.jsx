import React from 'react';
import ProductList from './components/ProductList';
import CartStatus from './components/CartStatus';
import UserExplorer from './components/UserExplorer';

function App() {
  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif', maxWidth: '800px', margin: '0 auto' }}>
      <h1 style={{ textAlign: 'center', color: '#2c3e50' }}>Redux Toolkit Amaliyot</h1>
      
      <section style={sectionStyle}>
        <h2>🛍️ Savat Boshqaruvi</h2>
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: '20px' }}>
          <div style={{ flex: 1 }}>
            <ProductList />
          </div>
          <div style={{ flex: 1, backgroundColor: '#f9f9f9', padding: '15px', borderRadius: '8px' }}>
            <CartStatus />
          </div>
        </div>
      </section>

      <hr style={{ margin: '40px 0' }} />

      <section style={sectionStyle}>
        <h2>📋 API bilan ishlash (Users)</h2>
        <UserExplorer />
      </section>
    </div>
  );
}

const sectionStyle = {
  border: '1px solid #ddd',
  padding: '20px',
  borderRadius: '12px',
  marginBottom: '20px',
  boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
};

export default App;