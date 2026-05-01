// src/pages/Cart.jsx
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import API from '../api/api';

export default function Cart() {
  const [cartItems, setCartItems] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem('cart')) || [];
    setCartItems(storedCart);
  }, []);

  const handleRemove = (id) => {
    const updatedCart = cartItems.filter(item => item.id !== id);
    setCartItems(updatedCart);
    localStorage.setItem('cart', JSON.stringify(updatedCart));
    toast.info('Item removed from cart');
  };

  const handleCheckout = async () => {
    if (cartItems.length === 0) return toast.error('Cart is empty!');

    try {
      const totalPrice = cartItems.reduce(
        (sum, item) => sum + item.price * (item.quantity || 1),
        0
      );

      const orderData = {
        userId: 1,
        totalPrice: totalPrice,
        status: 'PENDING',
        orderDate: new Date().toISOString(),
        items: cartItems.map(item => ({
          productName: item.name,
          price: item.price,
          quantity: item.quantity || 1,
          image: item.image || '',
        })),
      };

      await API.post('/orders/checkout', orderData);

      setCartItems([]);
      localStorage.setItem('cart', JSON.stringify([]));

      toast.success('Order placed successfully!');
      navigate('/orders');
    } catch (err) {
      console.error('Checkout Error:', err);
      toast.error('Failed to place order. Please try again.');
    }
  };

  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.price * (item.quantity || 1),
    0
  );
  const totalItems = cartItems.reduce((sum, item) => sum + (item.quantity || 1), 0);

  const formatCurrency = (amount) =>
    new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(amount);

  return (
    <div style={{ backgroundColor: '#EAEDED', minHeight: '100vh', padding: '30px 0' }}>
      <ToastContainer position="top-right" autoClose={2000} />
      <div style={{ maxWidth: '1000px', margin: '0 auto', display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
        
        {/* Cart Items */}
        <div style={{ flex: 3, backgroundColor: '#fff', borderRadius: '8px', padding: '20px' }}>
          <h2 style={{ marginBottom: '20px', color: '#131921' }}>Shopping Cart</h2>
          {cartItems.length === 0 ? (
            <p>Your cart is empty.</p>
          ) : (
            cartItems.map(item => (
              <div
                key={item.id}
                style={{
                  display: 'flex',
                  gap: '15px',
                  padding: '15px',
                  borderBottom: '1px solid #ddd',
                  alignItems: 'center',
                  borderRadius: '6px',
                  transition: 'transform 0.2s, box-shadow 0.2s',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.transform = 'scale(1.02)';
                  e.currentTarget.style.boxShadow = '0 6px 15px rgba(0,0,0,0.1)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.transform = 'scale(1)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                <img
                  src={item.image || 'https://via.placeholder.com/80'}
                  alt={item.name}
                  style={{ width: '80px', height: '80px', objectFit: 'contain', borderRadius: '4px' }}
                />

                <div style={{ flex: 1 }}>
                  <h4 style={{ marginBottom: '5px' }}>{item.name}</h4>
                  <p style={{ margin: '2px 0' }}>Price: {formatCurrency(item.price)}</p>
                  <p style={{ margin: '2px 0' }}>Quantity: {item.quantity || 1}</p>
                </div>

                <button
                  onClick={() => handleRemove(item.id)}
                  style={{
                    padding: '6px 12px',
                    backgroundColor: '#f0c14b',
                    border: '1px solid #a88734',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    fontWeight: 'bold',
                  }}
                  onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#ddb347')}
                  onMouseLeave={e => (e.currentTarget.style.backgroundColor = '#f0c14b')}
                >
                  Remove
                </button>
              </div>
            ))
          )}
        </div>

        {/* Subtotal Panel */}
        {cartItems.length > 0 && (
          <div
            style={{
              flex: 1,
              backgroundColor: '#fff',
              borderRadius: '8px',
              padding: '20px',
              height: 'fit-content',
              position: 'sticky',
              top: '30px',
            }}
          >
            <h3 style={{ marginBottom: '10px' }}>Subtotal ({totalItems} items)</h3>
            <p style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '20px' }}>{formatCurrency(totalPrice)}</p>
            <button
              onClick={handleCheckout}
              style={{
                width: '100%',
                padding: '12px',
                backgroundColor: '#f0c14b',
                border: '1px solid #a88734',
                borderRadius: '4px',
                fontWeight: 'bold',
                cursor: 'pointer',
                fontSize: '16px',
              }}
              onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#ddb347')}
              onMouseLeave={e => (e.currentTarget.style.backgroundColor = '#f0c14b')}
            >
              Proceed to Checkout
            </button>
          </div>
        )}
      </div>
    </div>
  );
}