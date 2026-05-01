import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import API from '../api/api';

function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await API.get(`/products/${id}`);
        setProduct(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
      existing.quantity = (existing.quantity || 1) + 1;
    } else {
      cart.push({ ...product, quantity: 1 });
    }
    localStorage.setItem('cart', JSON.stringify(cart));
    alert('Added to cart!');
  };

  if (!product) return <p style={{ textAlign: 'center', marginTop: '50px' }}>Loading...</p>;

  return (
    <div
      style={{
        padding: '20px',
        maxWidth: '900px',
        margin: '30px auto',
        display: 'flex',
        gap: '40px',
        backgroundColor: '#fff',
        borderRadius: '8px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
        alignItems: 'flex-start',
        flexWrap: 'wrap',
      }}
    >
      {/* Placeholder for product image */}
      <div
        style={{
          flex: '1 1 300px',
          minWidth: '250px',
          height: '300px',
          backgroundColor: '#f3f3f3',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          borderRadius: '8px',
          fontWeight: 'bold',
          color: '#555',
        }}
      >
        Product Image
      </div>

      {/* Product info */}
      <div style={{ flex: '2 1 400px', minWidth: '300px' }}>
        <h2 style={{ fontSize: '28px', marginBottom: '15px', color: '#131921' }}>{product.name}</h2>
        <p style={{ marginBottom: '15px', color: '#555' }}>{product.description}</p>
        <p style={{ fontSize: '22px', fontWeight: 'bold', marginBottom: '20px' }}>₹{product.price}</p>
        <button
          onClick={handleAddToCart}
          style={{
            padding: '12px 24px',
            backgroundColor: '#f0c14b',
            border: '1px solid #a88734',
            borderRadius: '4px',
            fontWeight: 'bold',
            cursor: 'pointer',
            fontSize: '16px',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#ddb347')}
          onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#f0c14b')}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export default ProductDetails;