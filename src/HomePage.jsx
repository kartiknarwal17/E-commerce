import React, { useEffect, useState } from 'react';

export default function HomePage() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch('https://fakestoreapi.com/products?limit=10')
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error('Fetch error:', err));
  }, []);

  return (
    <div className="product-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1rem' }}>
      {products.map((product) => (
        <div key={product.id} className="card" style={{ border: '1px solid #ccc', padding: '1rem' }}>
          <img src={product.image} alt={product.title} style={{ maxWidth: '100%', height: '150px', objectFit: 'contain' }} />
          <h3 style={{ fontSize: '1rem' }}>{product.title}</h3>
          <p style={{ fontWeight: 'bold' }}>${product.price}</p>
        </div>
      ))}
    </div>
  );
}
