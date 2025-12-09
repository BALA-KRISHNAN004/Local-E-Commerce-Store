import React, { useState } from 'react';

const TrackOrderPage = () => {
  const [orderId, setOrderId] = useState('');
  const [order, setOrder] = useState(null);
  const [error, setError] = useState(false);

  const handleTrack = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`/api/orders/${orderId}`);
      if (!res.ok) throw new Error('Order not found');
      const data = await res.json();
      setOrder(data);
      setError(false);
    } catch (err) {
      setOrder(null);
      setError(true);
    }
  };

  return (
    <div className="container" style={{ marginTop: '20px', maxWidth: '600px' }}>
      <h1>Track Your Order</h1>
      <form onSubmit={handleTrack} style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
        <input
          type="text"
          placeholder="Enter Order ID"
          value={orderId}
          onChange={(e) => setOrderId(e.target.value)}
          required
          style={{ flexGrow: 1, padding: '10px' }}
        />
        <button type="submit" className="btn">Track</button>
      </form>

      {error && <div style={{ color: 'red' }}>Order not found. Please check ID.</div>}

      {order && (
        <div className="card" style={{ padding: '20px' }}>
          <h2>Order Details</h2>
          <p><strong>ID:</strong> {order._id}</p>
          <p><strong>Total:</strong> ${order.totalPrice.toFixed(2)}</p>
          <p><strong>Paid:</strong> {order.isPaid ? 'Yes' : 'No'}</p>
          <p><strong>Delivered:</strong> {order.isDelivered ? 'Yes' : 'No'}</p>
          <h3>Items</h3>
          <ul>
            {order.orderItems.map((item) => (
              <li key={item._id} style={{ marginBottom: '10px', borderBottom: '1px solid #eee', paddingBottom: '5px' }}>
                <div><strong>{item.name}</strong> x {item.qty}</div>
                <div style={{ fontSize: '0.9rem', color: '#666' }}>Tracking ID: <span style={{ color: '#e67e22' }}>{item.trackingId}</span></div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default TrackOrderPage;
