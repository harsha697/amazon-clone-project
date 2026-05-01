import { useState } from 'react';
import API from '../api/api';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export default function Checkout() {
  const [success, setSuccess] = useState(false);

  const handleCheckout = async () => {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];

    if (cart.length === 0) {
      toast.error("Cart is empty!");
      return;
    }

    try {
      // ✅ Calculate total price
      const totalPrice = cart.reduce(
        (sum, item) => sum + item.price * (item.quantity || 1),
        0
      );

      // ✅ Create order data matching backend fields
      const orderData = {
        userId: 1, // Replace with logged-in user ID
        totalPrice: totalPrice,
        status: "PENDING",
        orderDate: new Date().toISOString(),
        items: cart.map(item => ({
          productName: item.name, // matches backend OrderItem
          price: item.price,
          quantity: item.quantity || 1
        })),
      };

      // ✅ POST order to backend
      await API.post('/orders/checkout', orderData);

      // ✅ Clear cart
      localStorage.removeItem('cart');
      window.dispatchEvent(new Event("storage")); // for navbar cart update

      // ✅ Success
      setSuccess(true);
      toast.success("Payment successful! Order placed.");

    } catch (err) {
      console.error("Checkout Error:", err);
      toast.error("Failed to place order. Try again.");
    }
  };

  return (
    <div
      style={{
        maxWidth: '500px',
        margin: '50px auto',
        padding: '30px',
        border: '1px solid #ddd',
        borderRadius: '8px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
        backgroundColor: '#fff',
        textAlign: 'center',
      }}
    >
      <ToastContainer position="top-right" autoClose={2000} />
      <h2 style={{ color: '#232f3e', marginBottom: '20px' }}>Checkout</h2>

      {success ? (
        <p style={{ fontSize: '16px', color: '#007600', fontWeight: 'bold' }}>
          ✅ Payment successful! Thank you for your order.
        </p>
      ) : (
        <>
          <p style={{ fontSize: '14px', marginBottom: '20px' }}>
            Proceed with your order.
          </p>

          <button
            onClick={handleCheckout}
            style={{
              padding: '10px 20px',
              borderRadius: '4px',
              backgroundColor: '#f0c14b',
              border: '1px solid #a88734',
              fontWeight: 'bold',
              cursor: 'pointer',
            }}
          >
            Pay Now
          </button>
        </>
      )}
    </div>
  );
}