import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const HomePage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [sort, setSort] = useState('');
  const [category, setCategory] = useState('');
  const [keyword, setKeyword] = useState('');

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        let url = '/api/products?';
        if (sort) url += `&sort=${sort}`;
        if (category) url += `&category=${category}`;
        if (keyword) url += `&keyword=${keyword}`;

        const res = await fetch(url);
        if (!res.ok) throw new Error('Failed to fetch');
        const data = await res.json();
        setProducts(data);
        setLoading(false);
      } catch (err) {
        console.error(err);
        setError(true);
        setLoading(false);
      }
    };

    fetchProducts();
  }, [sort, category, keyword]);

  if (loading) return <div className="loader">Loading...</div>;
  if (error) return <div className="loader">Error loading products.</div>;

  return (
    <div className="container" style={{ padding: '20px 0' }}>
      <h1>Fresh Local Goods</h1>
      
      {/* Filters & Search */}
      <div style={{ display: 'flex', gap: '15px', marginBottom: '20px', flexWrap: 'wrap' }}>
        <input 
          type="text" 
          placeholder="Search..." 
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          style={{ padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
        />
        <select value={sort} onChange={(e) => setSort(e.target.value)} style={{ padding: '8px' }}>
          <option value="">Sort By</option>
          <option value="lowest">Price: Low to High</option>
          <option value="highest">Price: High to Low</option>
        </select>
        <select value={category} onChange={(e) => setCategory(e.target.value)} style={{ padding: '8px' }}>
          <option value="">All Categories</option>
          <option value="Fruits">Fruits</option>
          <option value="Vegetables">Vegetables</option>
          <option value="Bakery">Bakery</option>
          <option value="Pantry">Pantry</option>
          <option value="Dairy & Eggs">Dairy & Eggs</option>
          <option value="Beverages">Beverages</option>
          <option value="Meat & Seafood">Meat & Seafood</option>
          <option value="Snacks">Snacks</option>
          <option value="Household">Household</option>
          <option value="Personal Care">Personal Care</option>
        </select>
      </div>

      {/* Product Display Logic */}
      {category ? (
         // If category is selected, show flat grid
        <div className="grid">
            {products.map((product) => (
            <div key={product._id} className="card">
                <Link to={`/product/${product._id}`}>
                <img src={product.image} alt={product.name} className="card-img-top" />
                </Link>
                <div className="card-body">
                <Link to={`/product/${product._id}`}>
                    <div className="card-title">{product.name}</div>
                </Link>
                <div className="card-price">${product.price.toFixed(2)}</div>
                </div>
            </div>
            ))}
        </div>
      ) : (
        // If no category selected, show grouped by category
        Object.entries(products.reduce((acc, product) => {
            (acc[product.category] = acc[product.category] || []).push(product);
            return acc;
        }, {})).map(([catName, catProducts]) => (
            <div key={catName} style={{ marginBottom: '40px' }}>
                <h2 style={{ borderBottom: '2px solid #eee', paddingBottom: '10px', marginBottom: '20px' }}>{catName}</h2>
                <div className="grid">
                    {catProducts.map((product) => (
                    <div key={product._id} className="card">
                        <Link to={`/product/${product._id}`}>
                        <img src={product.image} alt={product.name} className="card-img-top" />
                        </Link>
                        <div className="card-body">
                        <Link to={`/product/${product._id}`}>
                            <div className="card-title">{product.name}</div>
                        </Link>
                        <div className="card-price">${product.price.toFixed(2)}</div>
                        </div>
                    </div>
                    ))}
                </div>
            </div>
        ))
      )}
    </div>
  );
};

export default HomePage;
