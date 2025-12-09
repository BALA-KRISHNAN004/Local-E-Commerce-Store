import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../context/CartContext';

const Navbar = () => {
  const { cartItems } = useContext(CartContext);

  const cartCount = cartItems.reduce((acc, item) => acc + Number(item.qty), 0);

  return (
    <nav className="navbar">
      <div className="container">
        <Link to="/" className="nav-logo">
          LocalStore
        </Link>
        <ul className="nav-links">
          <li><Link to="/">Shop</Link></li>
          <li><Link to="/track">Track Order</Link></li>
          <li><Link to="/support">Support</Link></li>
          <li>
            <Link to="/cart" className="cart-icon">
              Cart
              {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
