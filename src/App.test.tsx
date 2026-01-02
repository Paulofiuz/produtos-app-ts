
import React from 'react';
import { render, screen } from '@testing-library/react';
import { BrowserRouter as Router } from 'react-router-dom';
import App from './App';

// Mock do router para os testes
const renderWithRouter = (ui: React.ReactElement) => {
  return render(<Router>{ui}</Router>);
};

describe('App Component', () => {
  test('renders navbar brand', () => {
    renderWithRouter(<App />);
    const brandElement = screen.getByText(/🛒 Loja Online/i);
    expect(brandElement).toBeInTheDocument();
  });

  test('renders navigation links', () => {
    renderWithRouter(<App />);
    const homeLink = screen.getByText(/Home/i);
    const categoriesLink = screen.getByText(/Categorias/i);
    
    expect(homeLink).toBeInTheDocument();
    expect(categoriesLink).toBeInTheDocument();
  });

  test('renders footer', () => {
    renderWithRouter(<App />);
    const footerText = screen.getByText(/Desenvolvido com React & TypeScript/i);
    expect(footerText).toBeInTheDocument();
  });
});