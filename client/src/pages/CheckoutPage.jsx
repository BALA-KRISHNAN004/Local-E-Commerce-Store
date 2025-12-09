import React, { useState, useContext } from 'react';
import { CartContext } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';

const CheckoutPage = () => {
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [country, setCountry] = useState('Local Area');
  const [paymentMethod, setPaymentMethod] = useState('Cash on Delivery'); // Default for local store

  const { cartItems, clearCart } = useContext(CartContext);
  const navigate = useNavigate();

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    
    // Create order object
    const orderData = {
      orderItems: cartItems.map(item => ({
        ...item,
        product: item._id // backend expects 'product' as ObjectId
      })),
      shippingAddress: { address, city, postalCode, country },
      paymentMethod,
      totalPrice: cartItems.reduce((acc, item) => acc + item.qty * item.price, 0),
    };

    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(orderData),
      });

      if (res.ok) {
        const data = await res.json();
        clearCart();
        // alert('Order Placed Successfully!');
        navigate(`/order-success?orderId=${data._id}`);
      } else {
        alert('Failed to place order');
      }
    } catch (error) {
      console.error(error);
      alert('Error placing order');
    }
  };

  return (
    <div className="container" style={{ maxWidth: '600px', marginTop: '20px' }}>
      <h1>Checkout</h1>
      <form onSubmit={handlePlaceOrder}>
        <div style={{ marginBottom: '15px' }}>
          <label>Address</label>
          <input
            type="text"
            required
            style={{ width: '100%', padding: '10px', marginTop: '5px' }}
            value={address}
            onChange={(e) => setAddress(e.target.value)}
          />
        </div>
        <div style={{ marginBottom: '15px' }}>
          <label>City</label>
          <input
            type="text"
            required
            style={{ width: '100%', padding: '10px', marginTop: '5px' }}
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
        </div>
        <div style={{ marginBottom: '15px' }}>
          <label>Postal Code</label>
          <input
            type="text"
            required
            style={{ width: '100%', padding: '10px', marginTop: '5px' }}
            value={postalCode}
            onChange={(e) => setPostalCode(e.target.value)}
          />
        </div>
        <div style={{ marginBottom: '15px' }}>
          <label>Payment Method</label>
          <select
            style={{ width: '100%', padding: '10px', marginTop: '5px' }}
            value={paymentMethod}
            onChange={(e) => setPaymentMethod(e.target.value)}
          >
            <option value="Cash on Delivery">Cash on Delivery</option>
            <option value="PayPal">PayPal (Simplified/Mock)</option>
          </select>
        </div>
        
        <button type="submit" className="btn btn-block">
          Place Order
        </button>
      </form>
    </div>
  );
};

export default CheckoutPage;
