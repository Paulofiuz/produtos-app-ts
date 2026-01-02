import { render, screen } from "@testing-library/react";
import { BrowserRouter as Router } from "react-router-dom";
import ProductCard from "./ProductCard";

const mockProduct = {
  id: 1,
  title: "Test Product",
  price: 99.99,
  description: "This is a test product description",
  category: "electronics",
  image: "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_.jpg",
  rating: {
    rate: 4.5,
    count: 120,
  },
};

describe("ProductCard Component", () => {
  beforeEach(() => {
    render(
      <Router>
        <ProductCard product={mockProduct} />
      </Router>
    );
  });

  test("renders product title", () => {
    const titleElement = screen.getByText(/Test Product/i);
    expect(titleElement).toBeInTheDocument();
  });

  test("renders product price correctly formatted", () => {
    const priceElement = screen.getByText(/\$99\.99/i);
    expect(priceElement).toBeInTheDocument();
  });

  test("renders product category", () => {
    const categoryElement = screen.getByText(/electronics/i);
    expect(categoryElement).toBeInTheDocument();
  });

  test('renders "Ver Detalhes" button', () => {
    const buttonElement = screen.getByRole("link", { name: /Ver Detalhes/i });
    expect(buttonElement).toBeInTheDocument();
  });

  test("has correct link to product details", () => {
    const linkElement = screen.getByRole("link", { name: /Ver Detalhes/i });
    expect(linkElement).toHaveAttribute("href", "/product/1");
  });
});
