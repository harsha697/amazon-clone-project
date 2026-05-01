// src/pages/CustomerService.jsx
export default function CustomerService() {
  return (
    <div style={{ backgroundColor: '#EAEDED', minHeight: '100vh', padding: '30px 20px' }}>
      <div style={{ maxWidth: '1000px', margin: '0 auto', backgroundColor: '#fff', borderRadius: '8px', padding: '40px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
        <h1 style={{ color: '#232f3e', marginBottom: '20px' }}>Customer Service</h1>
        <p style={{ fontSize: '16px', marginBottom: '10px' }}>We are here to help you 24/7. Contact us for any order, delivery, or account issues.</p>
        
        <div style={{ display: 'flex', gap: '20px', marginTop: '30px', flexWrap: 'wrap' }}>
          <div style={{ flex: '1 1 300px', backgroundColor: '#f7f7f7', borderRadius: '8px', padding: '20px' }}>
            <h3>Help with Your Orders</h3>
            <p>Track, return, or cancel your orders easily.</p>
          </div>
          <div style={{ flex: '1 1 300px', backgroundColor: '#f7f7f7', borderRadius: '8px', padding: '20px' }}>
            <h3>Payment & Refunds</h3>
            <p>Secure payment options and hassle-free refunds.</p>
          </div>
          <div style={{ flex: '1 1 300px', backgroundColor: '#f7f7f7', borderRadius: '8px', padding: '20px' }}>
            <h3>Account & Settings</h3>
            <p>Update your profile, address, and preferences.</p>
          </div>
        </div>
      </div>
    </div>
  );
}