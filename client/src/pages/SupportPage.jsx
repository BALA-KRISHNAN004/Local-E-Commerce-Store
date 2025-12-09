import React, { useState } from 'react';

const SupportPage = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/support', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, message }),
      });
      if (res.ok) {
        setSubmitted(true);
      }
    } catch (error) {
      console.error(error);
      alert('Error sending message');
    }
  };

  if (submitted) {
    return (
      <div className="container" style={{ marginTop: '50px', textAlign: 'center' }}>
        <h2>Thank you!</h2>
        <p>Your support ticket has been received. We will contact you shortly.</p>
      </div>
    );
  }

  return (
    <div className="container" style={{ marginTop: '20px', maxWidth: '600px' }}>
      <h1>Customer Support</h1>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '15px' }}>
          <label>Name</label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={{ width: '100%', padding: '10px' }}
          />
        </div>
        <div style={{ marginBottom: '15px' }}>
          <label>Email</label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{ width: '100%', padding: '10px' }}
          />
        </div>
        <div style={{ marginBottom: '15px' }}>
          <label>Message</label>
          <textarea
            required
            rows="5"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            style={{ width: '100%', padding: '10px' }}
          ></textarea>
        </div>
        <button type="submit" className="btn btn-block">Submit Ticket</button>
      </form>
    </div>
  );
};

export default SupportPage;
