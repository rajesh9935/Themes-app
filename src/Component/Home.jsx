import React, {useEffect, useState } from 'react';
import axios from 'axios';
import CreateContext from '../Context/CreateContext';

const Home = () => {
  const [products, setProducts] = useState([]);
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get('https://fakestoreapi.com/products');
        setProducts(response.data);
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    };

    fetchProducts();
  }, []);

  return (
    <main className="pt-20 p-4">
      <h2 className="text-2xl mb-4">Home Page</h2>
      <p className="mb-4">Welcome to the themed React application.</p>
      <button className="px-4 py-2 bg-blue-500 text-white rounded mb-4">Click Me</button>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {products.slice(0, 6).map(product => (
          <div key={product.id} className="border p-4 rounded shadow-md bg-white dark:bg-gray-700">
            <h3 className="font-bold text-lg">{product.title}</h3>
            <p className="text-sm">${product.price}</p>
          </div>
        ))}
      </div>
    </main>
  );
};

export default Home;
