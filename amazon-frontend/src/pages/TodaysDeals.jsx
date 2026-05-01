// src/pages/TodaysDeals.jsx
import { useEffect, useState } from 'react';
import API from '../api/api';

export default function TodaysDeals() {
  const [deals, setDeals] = useState([]);

  useEffect(() => {
    // Fetch products or deals from backend or static array
    const fetchDeals = async () => {
      try {
        const res = await API.get('/products'); // replace with your deals endpoint
        setDeals(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchDeals();
  }, []);

  return (
    <div style={{ backgroundColor: '#EAEDED', minHeight: '100vh', paddingBottom: '50px' }}>
      {/* Hero Banner */}
      <div style={{
        width: '100%',
        height: '250px',
        backgroundImage: `url('https://images.unsplash.com/photo-1498050108023-c5249f4df085?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        marginBottom: '30px',
      }} />

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
        <h2 style={{ color: '#232f3e', marginBottom: '20px' }}>Today's Deals</h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '20px' }}>
          {deals.map(product => (
            <div key={product.id} style={{
              backgroundColor: '#fff',
              borderRadius: '8px',
              overflow: 'hidden',
              boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
              transition: 'transform 0.2s',
            }}
              onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.03)'}
              onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
            >
              <img src={product.image || 'https://via.placeholder.com/200'} alt={product.name} style={{ width: '100%', height: '180px', objectFit: 'contain', backgroundColor: '#f7f7f7' }} />
              <div style={{ padding: '10px' }}>
                <p style={{ fontWeight: 'bold', margin: '5px 0' }}>{product.name}</p>
                <p style={{ color: '#b12704', fontWeight: 'bold' }}>₹{product.price}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}