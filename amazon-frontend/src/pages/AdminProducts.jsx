// src/pages/AdminProducts.jsx
import { useEffect, useState } from 'react';
import API from '../api/api';

export default function AdminProducts() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await API.get('/products');
        setProducts(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchProducts();
  }, []);

  return (
    <div style={{ maxWidth: '1000px', margin: '50px auto', padding: '20px' }}>
      <h2 style={{ color: '#232f3e', marginBottom: '20px' }}>Admin Products</h2>

      <div style={{ display: 'grid', gap: '20px', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))' }}>
        {products.map((product) => (
          <div
            key={product.id}
            style={{
              border: '1px solid #ddd',
              borderRadius: '8px',
              padding: '15px',
              backgroundColor: '#fff',
              boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <h4 style={{ color: '#111', marginBottom: '10px' }}>{product.name}</h4>
            <p style={{ fontWeight: 'bold', fontSize: '16px', marginBottom: '10px' }}>
              ₹{product.price}
            </p>
            <div style={{ display: 'flex', gap: '10px' }}>
              <button
                style={{
                  flex: 1,
                  padding: '8px',
                  borderRadius: '4px',
                  backgroundColor: '#f0c14b',
                  border: '1px solid #a88734',
                  fontWeight: 'bold',
                  cursor: 'pointer',
                  transition: 'background-color 0.2s',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#ddb347')}
                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#f0c14b')}
              >
                Edit
              </button>
              <button
                style={{
                  flex: 1,
                  padding: '8px',
                  borderRadius: '4px',
                  backgroundColor: '#d9534f',
                  border: '1px solid #c12e2a',
                  color: '#fff',
                  fontWeight: 'bold',
                  cursor: 'pointer',
                  transition: 'background-color 0.2s',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#c9302c')}
                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#d9534f')}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      <button
        style={{
          marginTop: '30px',
          padding: '12px 20px',
          borderRadius: '4px',
          backgroundColor: '#f0c14b',
          border: '1px solid #a88734',
          fontWeight: 'bold',
          cursor: 'pointer',
        }}
      >
        Add New Product
      </button>
    </div>
  );
}