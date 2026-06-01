import React, { useState } from 'react';

export default function ProductCatalog() {
  const [products] = useState([
    { id: 1, name: 'Premium T-Shirt', price: '$49.99', image: 'tshirt.jpg' },
    { id: 2, name: 'Designer Jeans', price: '$129.99', image: 'jeans.jpg' },
    { id: 3, name: 'Casual Blazer', price: '$199.99', image: 'blazer.jpg' },
    { id: 4, name: 'Summer Dress', price: '$89.99', image: 'dress.jpg' },
    { id: 5, name: 'Sports Jacket', price: '$159.99', image: 'jacket.jpg' },
    { id: 6, name: 'Classic Sneakers', price: '$119.99', image: 'sneakers.jpg' },
  ]);

  return (
    <section className="product-catalog">
      <h2>Our Collections</h2>
      <div className="products-grid">
        {products.map(product => (
          <div key={product.id} className="product-card">
            <img src={product.image} alt={product.name} />
            <h3>{product.name}</h3>
            <p className="price">{product.price}</p>
            <button className="add-to-cart">Add to Cart</button>
          </div>
        ))}
      </div>
    </section>
  );
}
