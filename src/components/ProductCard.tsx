import React from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../types/product';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <div className="col-md-4 mb-4">
      <div className="card h-100 shadow-sm">
        <div className="card-img-top-container d-flex justify-content-center align-items-center" style={{ height: '250px' }}>
          <img 
            src={product.image} 
            className="card-img-top p-3" 
            alt={product.title}
            style={{ 
              maxHeight: '100%', 
              width: 'auto', 
              objectFit: 'contain' 
            }}
          />
        </div>
        <div className="card-body d-flex flex-column">
          <h5 className="card-title" style={{ fontSize: '1rem', height: '3rem', overflow: 'hidden' }}>
            {product.title}
          </h5>
          <p className="card-text text-muted" style={{ fontSize: '0.8rem', flex: '1' }}>
            {product.description.length > 100 
              ? `${product.description.substring(0, 100)}...` 
              : product.description}
          </p>
          <div className="mt-auto">
            <div className="d-flex justify-content-between align-items-center mb-2">
              <span className="h5 text-primary mb-0">${product.price.toFixed(2)}</span>
              <span className="badge bg-info text-dark">{product.category}</span>
            </div>
            <div className="d-flex justify-content-between align-items-center mb-3">
              <small className="text-warning">
                {'★'.repeat(Math.round(product.rating.rate))}
                {'☆'.repeat(5 - Math.round(product.rating.rate))}
                <span className="text-muted ms-1">({product.rating.count})</span>
              </small>
            </div>
            <Link to={`/product/${product.id}`} className="btn btn-primary w-100">
              Ver Detalhes
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;