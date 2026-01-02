import React from 'react';
import ProductList from '../components/ProductList';

const HomePage: React.FC = () => {
  return (
    <div>
      <header className="bg-primary text-white py-4 mb-4">
        <div className="container">
          <h1>Loja de Produtos Online</h1>
          <p className="lead">Encontre os melhores produtos com os melhores preços</p>
        </div>
      </header>
      <ProductList />
    </div>
  );
};

export default HomePage;