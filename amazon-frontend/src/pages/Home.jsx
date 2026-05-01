import { useEffect, useState } from 'react';
import API from '../api/api';
import './Home.css';

function Home() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    API.get('/products')
      .then(res => setProducts(res.data))
      .catch(err => console.error(err));
  }, []);

  // split products into rows
  const row1 = products.slice(0, 2);
  const row2 = products.slice(2, 5);
  const row3 = products.slice(5, 6);

  return (
    <div className="home">

      {/* HERO IMAGE */}
      <img
        className="home__image"
        src="https://images.unsplash.com/photo-1519389950473-47ba0277781c"
        alt="banner"
      />

      {/* ROW 1 */}
      <div className="home__row">
        {row1.map(p => <Product key={p.id} product={p} />)}
      </div>

      {/* ROW 2 */}
      <div className="home__row">
        {row2.map(p => <Product key={p.id} product={p} />)}
      </div>

      {/* ROW 3 */}
      <div className="home__row">
        {row3.map(p => <Product key={p.id} product={p} big />)}
      </div>

    </div>
  );
}

function Product({ product, big }) {

  // ✅ ADD TO CART FUNCTION (ONLY ADDITION)
  const addToCart = () => {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];

    cart.push(product);

    localStorage.setItem('cart', JSON.stringify(cart));

    // update navbar count instantly
    window.dispatchEvent(new Event("storage"));

    alert("Added to cart ✅");
  };

  return (
    <div className={`product ${big ? 'big' : ''}`}>
      <h4>{product.name}</h4>

      <div className="product__price">
        <strong>₹{product.price}</strong>
      </div>

      {/* ⭐ rating (fake for now) */}
      <div className="product__rating">
        {Array(4).fill().map((_, i) => (
          <span key={i}>⭐</span>
        ))}
      </div>

      <img src={product.image} alt={product.name} />

      {/* ✅ ONLY CHANGE HERE */}
      <button onClick={addToCart}>
        Add to Basket
      </button>
    </div>
  );
}

export default Home;