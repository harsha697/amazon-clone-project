import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import ProductDetails from './pages/ProductDetails';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import OrderHistory from './pages/OrderHistory';
import AdminProducts from './pages/AdminProducts';
import TodaysDeals from './pages/TodaysDeals';
import CustomerService from './pages/CustomerService';
import GiftCards from './pages/GiftCards';
import Sell from './pages/Sell';

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        {/* Main Pages */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/orders" element={<OrderHistory />} />
        <Route path="/admin/products" element={<AdminProducts />} />
        <Route path="/products/:id" element={<ProductDetails />} />

        {/* Navigation Menu Pages */}
        <Route path="/deals" element={<TodaysDeals />} />
        <Route path="/customer-service" element={<CustomerService />} />
        <Route path="/gift-cards" element={<GiftCards />} />
        <Route path="/sell" element={<Sell />} />
      </Routes>
    </Router>
  );
}

export default App;