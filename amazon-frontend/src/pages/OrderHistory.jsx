// src/pages/OrderHistory.jsx
import { useEffect, useState } from 'react';
import API from '../api/api';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export default function OrderHistory() {
  const [orders, setOrders] = useState([]);

  const userId = 1; // replace with real logged-in user ID

  const fetchOrders = async () => {
    try {
      const res = await API.get(`/orders/user/${userId}`);
      setOrders(res.data);
    } catch (err) {
      console.error(err);
      toast.error('Failed to fetch orders.');
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const formatCurrency = (amount) =>
    new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(amount);

  // Delete single order
  const handleDeleteOrder = async (orderId) => {
    try {
      await API.delete(`/orders/${orderId}`);
      toast.success('Order deleted.');
      fetchOrders();
    } catch (err) {
      console.error(err);
      toast.error('Failed to delete order.');
    }
  };

  // Clear all orders
  const handleClearAll = async () => {
    if (!window.confirm('Are you sure you want to clear all orders?')) return;
    try {
      await API.delete(`/orders/user/${userId}`);
      toast.success('All orders cleared.');
      fetchOrders();
    } catch (err) {
      console.error(err);
      toast.error('Failed to clear orders.');
    }
  };

  return (
    <div style={{ backgroundColor: '#EAEDED', minHeight: '100vh', padding: '30px 0' }}>
      <ToastContainer position="top-right" autoClose={2000} />

      <div style={{ maxWidth: '1000px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h2 style={{ color: '#232f3e', marginBottom: '20px' }}>Your Orders</h2>
          {orders.length > 0 && (
            <button
              onClick={handleClearAll}
              style={{
                padding: '8px 16px',
                backgroundColor: '#f0c14b',
                border: '1px solid #a88734',
                borderRadius: '4px',
                fontWeight: 'bold',
                cursor: 'pointer',
                height: 'fit-content',
              }}
            >
              Clear All Orders
            </button>
          )}
        </div>

        {orders.length === 0 ? (
          <p>You haven’t placed any orders yet.</p>
        ) : (
          orders.map((order) => (
            <div
              key={order.id}
              style={{
                backgroundColor: '#fff',
                borderRadius: '8px',
                padding: '20px',
                boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                transition: 'transform 0.2s, box-shadow 0.2s',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'scale(1.01)';
                e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'scale(1)';
                e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.1)';
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <p style={{ fontWeight: 'bold', marginBottom: '5px' }}>Order ID: {order.id}</p>
                  <p style={{ marginBottom: '5px' }}>
                    Date: {new Date(order.orderDate || order.date).toLocaleString()}
                  </p>
                  <p style={{ fontWeight: 'bold' }}>Total: {formatCurrency(order.totalPrice || order.total)}</p>
                </div>

                {/* Delete single order button */}
                <button
                  onClick={() => handleDeleteOrder(order.id)}
                  style={{
                    padding: '6px 12px',
                    backgroundColor: '#e53935',
                    color: '#fff',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    fontWeight: 'bold',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#d32f2f')}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#e53935')}
                >
                  Delete
                </button>
              </div>

              {/* Items List */}
              <div style={{ marginTop: '15px' }}>
                {order.items?.map((item) => (
                  <div
                    key={item.id}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      padding: '8px 0',
                      borderBottom: '1px solid #eee',
                    }}
                  >
                    <img
                      src={item.image || 'https://via.placeholder.com/60'}
                      alt={item.productName}
                      style={{ width: '60px', height: '60px', objectFit: 'contain' }}
                    />
                    <div>
                      <p style={{ margin: 0 }}>{item.productName}</p>
                      <p style={{ margin: '2px 0' }}>
                        {item.quantity} x {formatCurrency(item.price)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}