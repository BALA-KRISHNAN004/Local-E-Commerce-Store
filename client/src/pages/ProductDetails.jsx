import React, { useEffect, useState, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);
  const { addToCart } = useContext(CartContext);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProduct = async () => {
      const res = await fetch(`/api/products/${id}`);
      const data = await res.json();
      setProduct(data);
    };
    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    addToCart(product, qty);
    navigate('/cart');
  };

  if (!product) return <div className="loader">Loading...</div>;

  return (
    <div className="container" style={{ marginTop: '20px' }}>
      <button className="btn" onClick={() => navigate(-1)} style={{ marginBottom: '20px' }}>
        Back
      </button>
      <div className="grid-2">
        <img src={product.image} alt={product.name} style={{ width: '100%', borderRadius: '8px' }} />
        <div style={{ padding: '20px' }}>
          <h2>{product.name}</h2>
          <p style={{ fontSize: '1.5rem', color: '#e67e22', fontWeight: 'bold' }}>
            ${product.price}
          </p>
          <p>{product.description}</p>
          
          <div style={{ marginTop: '20px' }}>
            <label>Quantity: </label>
            <select
              value={qty}
              onChange={(e) => setQty(Number(e.target.value))}
              style={{ padding: '5px', marginLeft: '10px' }}
            >
              {[...Array(product.countInStock).keys()].map((x) => (
                <option key={x + 1} value={x + 1}>
                  {x + 1}
                </option>
              ))}
            </select>
          </div>

          <button
            className="btn btn-block"
            onClick={handleAddToCart}
            disabled={product.countInStock === 0}
            style={{ marginTop: '20px' }}
          >
            {product.countInStock > 0 ? 'Add To Cart' : 'Out of Stock'}
          </button>
        </div>
      </div>
      
      {/* Reviews Section */}
      <div style={{ marginTop: '40px' }}>
        <h2>Reviews</h2>
        {product.reviews.length === 0 && <p>No reviews yet</p>}
        {product.reviews.map(review => (
            <div key={review._id} style={{ borderBottom: '1px solid #ddd', padding: '10px 0' }}>
                <strong>{review.name}</strong>
                <span style={{ marginLeft: '10px', color: '#f39c12' }}>
                    {'★'.repeat(review.rating)}
                </span>
                <p>{review.comment}</p>
            </div>
        ))}

        <h3 style={{ marginTop: '20px' }}>Write a Review</h3>
        <ReviewForm productId={id} onReviewAdded={() => window.location.reload()} />
      </div>
    </div>
  );
};

const ReviewForm = ({ productId, onReviewAdded }) => {
    const [name, setName] = useState('');
    const [rating, setRating] = useState(5);
    const [comment, setComment] = useState('');

    const submitHandler = async (e) => {
        e.preventDefault();
        await fetch(`/api/products/${productId}/reviews`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, rating, comment }),
        });
        onReviewAdded();
    };

    return (
        <form onSubmit={submitHandler} style={{ maxWidth: '500px' }}>
            <div style={{ marginBottom: '10px' }}>
                <label>Name: </label>
                <input required value={name} onChange={e => setName(e.target.value)} style={{ width: '100%', padding: '8px' }} />
            </div>
            <div style={{ marginBottom: '10px' }}>
                <label>Rating: </label>
                <select value={rating} onChange={e => setRating(e.target.value)} style={{ width: '100%', padding: '8px' }}>
                    <option value="1">1 - Poor</option>
                    <option value="2">2 - Fair</option>
                    <option value="3">3 - Good</option>
                    <option value="4">4 - Very Good</option>
                    <option value="5">5 - Excellent</option>
                </select>
            </div>
            <div style={{ marginBottom: '10px' }}>
                <label>Comment: </label>
                <textarea required value={comment} onChange={e => setComment(e.target.value)} style={{ width: '100%', padding: '8px' }}></textarea>
            </div>
            <button type="submit" className="btn">Submit Review</button>
        </form>
    );
};

export default ProductDetails;
