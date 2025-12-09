import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';

const CartPage = () => {
  const { cartItems, removeFromCart, clearCart } = useContext(CartContext);
  const navigate = useNavigate();

  const totalPrice = cartItems.reduce((acc, item) => acc + item.qty * item.price, 0).toFixed(2);

  const checkoutHandler = () => {
    navigate('/checkout?redirect=shipping'); // Basic redirect logic
    // Actually, I'll just create a simple /checkout page
    navigate('/checkout');
  };

  return (
    <div className="container" style={{ marginTop: '20px' }}>
      <h1>Shopping Cart</h1>
      {cartItems.length === 0 ? (
        <p>
          Your cart is empty <Link to="/">Go Back</Link>
        </p>
      ) : (
        <div className="grid-2">
          <div>
            {cartItems.map((item) => (
              <div
                key={item._id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  borderBottom: '1px solid #ddd',
                  padding: '10px 0',
                }}
              >
                <img
                  src={item.image}
                  alt={item.name}
                  style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: '4px' }}
                />
                <Link to={`/product/${item._id}`} style={{ fontWeight: 'bold' }}>
                  {item.name}
                </Link>
                <div>${item.price}</div>
                <div>Qty: {item.qty}</div>
                <button
                  className="btn"
                  style={{ background: '#dc3545' }}
                  onClick={() => removeFromCart(item._id)}
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
          <div className="card">
            <div className="card-body">
              <h3>Subtotal ({cartItems.reduce((acc, item) => acc + item.qty, 0)}) items</h3>
              <div style={{ fontSize: '1.5rem', margin: '10px 0' }}>${totalPrice}</div>
              <button
                className="btn btn-block"
                disabled={cartItems.length === 0}
                onClick={checkoutHandler}
              >
                Proceed To Checkout
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartPage;
