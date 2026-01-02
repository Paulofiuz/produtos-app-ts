import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getProductById } from '../services/api';
import { Product } from '../types/product';
import LoadingSpinner from '../components/LoadingSpinner';

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProduct = async () => {
      if (!id) return;
      
      try {
        setLoading(true);
        const data = await getProductById(parseInt(id));
        setProduct(data);
        setError(null);
      } catch (err) {
        setError('Erro ao carregar detalhes do produto.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) {
    return <LoadingSpinner />;
  }

  if (error || !product) {
    return (
      <div className="container mt-4">
        <div className="alert alert-danger" role="alert">
          {error || 'Produto não encontrado'}
        </div>
        <Link to="/" className="btn btn-primary">
          Voltar para a Loja
        </Link>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      <nav aria-label="breadcrumb">
        <ol className="breadcrumb">
          <li className="breadcrumb-item">
            <Link to="/">Home</Link>
          </li>
          <li className="breadcrumb-item">
            <Link to="/">Produtos</Link>
          </li>
          <li className="breadcrumb-item active" aria-current="page">
            {product.title}
          </li>
        </ol>
      </nav>

      <div className="row">
        <div className="col-md-6">
          <div className="card mb-4">
            <div className="card-body text-center">
              <img 
                src={product.image} 
                alt={product.title}
                className="img-fluid"
                style={{ maxHeight: '400px', objectFit: 'contain' }}
              />
            </div>
          </div>
        </div>
        
        <div className="col-md-6">
          <div className="card">
            <div className="card-body">
              <h1 className="card-title">{product.title}</h1>
              <h2 className="text-primary mb-4">${product.price.toFixed(2)}</h2>
              
              <div className="mb-3">
                <span className="badge bg-info text-dark me-2">{product.category}</span>
                <span className="text-warning">
                  {'★'.repeat(Math.round(product.rating.rate))}
                  {'☆'.repeat(5 - Math.round(product.rating.rate))}
                  <span className="text-muted ms-2">
                    {product.rating.rate} ({product.rating.count} avaliações)
                  </span>
                </span>
              </div>
              
              <p className="card-text">{product.description}</p>
              
              <div className="mt-4">
                <button className="btn btn-primary btn-lg me-2">
                  Adicionar ao Carrinho
                </button>
                <Link to="/" className="btn btn-outline-secondary">
                  Continuar Comprando
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;