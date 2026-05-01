// src/pages/Sell.jsx
export default function Sell() {
  return (
    <div style={{ backgroundColor: '#EAEDED', minHeight: '100vh', padding: '30px 20px' }}>
      <div style={{ maxWidth: '900px', margin: '0 auto', backgroundColor: '#fff', borderRadius: '8px', padding: '40px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
        <h1 style={{ color: '#232f3e', marginBottom: '20px' }}>Sell on Amazon Clone</h1>
        <p style={{ fontSize: '16px', marginBottom: '20px' }}>Start selling your products to millions of customers.</p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div style={{ backgroundColor: '#f7f7f7', padding: '20px', borderRadius: '8px' }}>
            <h3>Step 1: Create a Seller Account</h3>
            <p>Sign up and set up your seller profile quickly.</p>
          </div>
          <div style={{ backgroundColor: '#f7f7f7', padding: '20px', borderRadius: '8px' }}>
            <h3>Step 2: Add Your Products</h3>
            <p>Upload product images, descriptions, and prices.</p>
          </div>
          <div style={{ backgroundColor: '#f7f7f7', padding: '20px', borderRadius: '8px' }}>
            <h3>Step 3: Start Selling</h3>
            <p>Reach customers and manage orders easily.</p>
          </div>
        </div>

        <button style={{
          marginTop: '30px',
          padding: '12px 24px',
          backgroundColor: '#f0c14b',
          border: '1px solid #a88734',
          borderRadius: '4px',
          cursor: 'pointer',
          fontWeight: 'bold',
          fontSize: '16px'
        }}>Get Started</button>
      </div>
    </div>
  );
}