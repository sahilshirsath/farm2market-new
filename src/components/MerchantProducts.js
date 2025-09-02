import React, { useEffect, useState } from 'react';

const MerchantProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch products listed by farmers
    fetch('http://localhost:5000/api/crops/available')
      .then(res => res.json())
      .then(data => {
        setProducts(data);
        setLoading(false);
      });
  }, []);

  return (
    <div className="max-w-4xl mx-auto mt-10">
      <h2 className="text-2xl font-bold mb-6">Available Products</h2>
      {loading ? (
        <p>Loading...</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {products.map(product => (
            <div key={product._id} className="border rounded p-4 shadow">
              <h3 className="font-bold">{product.title}</h3>
              <p>{product.description}</p>
              <p>Category: {product.category}</p>
              <p>Price: ₹{product.price} / {product.priceType}</p>
              <p>Quantity: {product.quantity} {product.quantityType}</p>
              <p>Location: {product.district}, {product.state}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MerchantProducts;