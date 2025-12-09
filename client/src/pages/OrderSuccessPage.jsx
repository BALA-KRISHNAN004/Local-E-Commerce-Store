import React, { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';

const OrderSuccessPage = () => {
  const [searchParams] = useSearchParams();
  const orderId = searchParams.get('orderId');
  const [order, setOrder] = useState(null);

  useEffect(() => {
    const fetchOrder = async () => {
      const res = await fetch(`/api/orders/${orderId}`);
      if (res.ok) {
          const data = await res.json();
          setOrder(data);
      }
    };
    if (orderId) fetchOrder();
  }, [orderId]);

  if (!order) return <div className="loader">Loading Order Details...</div>;

  return (
    <div className="container" style={{ marginTop: '50px', textAlign: 'center' }}>
      <h1 style={{ color: 'green' }}>Order Placed Successfully!</h1>
      <p>Thank you for your purchase.</p>
      
      <div className="card" style={{ maxWidth: '600px', margin: '20px auto', padding: '20px', textAlign: 'left' }}>
        <h3>Order ID: {order._id}</h3>
        <p><strong>Total:</strong> ${order.totalPrice.toFixed(2)}</p>
        
        <h4 style={{ marginTop: '20px' }}>Items & Tracking IDs</h4>
        <ul>
            {order.orderItems.map(item => (
                <li key={item._id} style={{ marginBottom: '10px', borderBottom: '1px solid #eee', paddingBottom: '10px' }}>
                    <strong>{item.name}</strong> (x{item.qty}) <br/>
                    <span style={{ color: '#e67e22', fontWeight: 'bold' }}>Tracking ID: {item.trackingId}</span>
                </li>
            ))}
        </ul>
      </div>

      <Link to="/" className="btn">Continue Shopping</Link>
    </div>
  );
};

export default OrderSuccessPage;
