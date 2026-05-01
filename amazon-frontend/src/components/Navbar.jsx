// src/components/Navbar.jsx
import { Link, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import jwtDecode from 'jwt-decode';
import { FaShoppingCart, FaSearch, FaMapMarkerAlt } from 'react-icons/fa';
import './Navbar.css';

function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  const [cartCount, setCartCount] = useState(0);
  const [isAdmin, setIsAdmin] = useState(false);
  const [username, setUsername] = useState('');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [categories, setCategories] = useState([
    { id: 1, name: 'Electronics' },
    { id: 2, name: 'Books' },
    { id: 3, name: 'Fashion' },
    { id: 4, name: 'Home & Kitchen' },
    { id: 5, name: 'Toys & Games' },
  ]);
  const [categoriesOpen, setCategoriesOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    // Decode token
    if (token) {
      try {
        const decoded = jwtDecode(token);
        setIsAdmin(decoded.role === 'ADMIN');
        setUsername(decoded.sub || 'User');
      } catch {
        console.error('Invalid token');
      }
    }

    // Update cart count
    const updateCart = () => {
      const cart = JSON.parse(localStorage.getItem('cart')) || [];
      setCartCount(cart.length);
    };

    updateCart();
    window.addEventListener('storage', updateCart);

    return () => {
      window.removeEventListener('storage', updateCart);
    };
  }, [token]);

  // Logout
  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  // Search handler
  const handleSearch = () => {
    if (!searchTerm.trim()) return;
    navigate(`/search?q=${searchTerm}`);
  };

  return (
    <>
      {/* 🔝 TOP HEADER */}
      <div className="navbar-top">
        {/* Logo */}
        <Link to="/" className="logo">amazon</Link>

        {/* Location */}
        <div className="location">
          <FaMapMarkerAlt />
          <div>
            <span className="small-text">Deliver to</span>
            <span className="bold-text">India</span>
          </div>
        </div>

        {/* Search */}
        <div className="search-bar">
          <input
            type="text"
            placeholder="Search Amazon"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
          />
          <button onClick={handleSearch}>
            <FaSearch />
          </button>
        </div>

        {/* RIGHT SECTION */}
        <div className="nav-right">
          {/* Language */}
          <div className="language">EN ▾</div>

          {/* Account */}
          <div
            className="account"
            onMouseEnter={() => setDropdownOpen(true)}
            onMouseLeave={() => setDropdownOpen(false)}
          >
            <span className="small-text">
              {token ? `Hello, ${username}` : 'Hello, Sign in'}
            </span>
            <span className="bold-text">Account & Lists</span>

            {dropdownOpen && (
              <div className="dropdown">
                {token ? (
                  <>
                    <Link to="/profile">Your Account</Link>
                    <Link to="/orders">Your Orders</Link>
                    {isAdmin && <Link to="/admin/products">Admin Panel</Link>}
                    <button onClick={handleLogout}>Sign Out</button>
                  </>
                ) : (
                  <>
                    <Link to="/login">Sign In</Link>
                    <Link to="/signup">Create Account</Link>
                  </>
                )}
              </div>
            )}
          </div>

          {/* Orders */}
          <Link to="/orders" className="orders">
            <span className="small-text">Returns</span>
            <span className="bold-text">& Orders</span>
          </Link>

          {/* Cart */}
          <Link to="/cart" className="cart">
            <FaShoppingCart />
            <span className="cart-count">{cartCount}</span>
          </Link>
        </div>
      </div>

      {/* 🔽 BOTTOM HEADER */}
      <div className="navbar-bottom">
        {/* Categories */}
        <div
          className="categories"
          onMouseEnter={() => setCategoriesOpen(true)}
          onMouseLeave={() => setCategoriesOpen(false)}
        >
          ☰ All
          {categoriesOpen && (
            <div className="categories-menu">
              {categories.map((cat) => (
                <Link key={cat.id} to={`/category/${cat.name}`}>
                  {cat.name}
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* Extra Links */}
        <div className="nav-links">
          <Link to="/deals">Today's Deals</Link>
          <Link to="/customer-service">Customer Service</Link>
          <Link to="/gift-cards">Gift Cards</Link>
          <Link to="/sell">Sell</Link>
        </div>
      </div>
    </>
  );
}

export default Navbar;