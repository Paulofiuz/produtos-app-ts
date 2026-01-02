import React, { useState, useEffect } from 'react';
import { getCategories, getProductsByCategory } from '../services/api';
import { Product } from '../types/product';
import ProductCard from '../components/ProductCard';
import LoadingSpinner from '../components/LoadingSpinner';

const Categories: React.FC = () => {
  const [categories, setCategories] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const data = await getCategories();
        setCategories(data);
        if (data.length > 0) {
          setSelectedCategory(data[0]);
        }
      } catch (error) {
        console.error('Error fetching categories:', error);
      }
    };

    fetchCategories();
  }, []);

  useEffect(() => {
    const fetchProductsByCategory = async () => {
      if (!selectedCategory) return;

      try {
        setLoading(true);
        const data = await getProductsByCategory(selectedCategory);
        setProducts(data);
      } catch (error) {
        console.error('Error fetching products by category:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProductsByCategory();
  }, [selectedCategory]);

  return (
    <div className="container mt-4">
      <h1 className="mb-4">Categorias</h1>
      
      <div className="mb-4">
        <div className="btn-group" role="group">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              className={`btn ${
                selectedCategory === category ? 'btn-primary' : 'btn-outline-primary'
              }`}
              onClick={() => setSelectedCategory(category)}
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <h2 className="mb-4">
        {selectedCategory.charAt(0).toUpperCase() + selectedCategory.slice(1)}
      </h2>

      {loading ? (
        <LoadingSpinner />
      ) : (
        <div className="row">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Categories;