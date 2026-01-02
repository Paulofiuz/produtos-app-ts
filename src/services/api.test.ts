import axios from "axios";
import MockAdapter from "axios-mock-adapter";
import { getProducts, getProductById, getCategories } from "./api";

const mock = new MockAdapter(axios);
const API_URL = "https://fakestoreapi.com";

describe("API Service", () => {
  beforeEach(() => {
    mock.reset();
  });

  test("getProducts returns products array", async () => {
    const mockProducts = [
      { id: 1, title: "Product 1", price: 100 },
      { id: 2, title: "Product 2", price: 200 },
    ];

    mock.onGet(`${API_URL}/products`).reply(200, mockProducts);

    const products = await getProducts();
    expect(products).toEqual(mockProducts);
  });

  test("getProductById returns single product", async () => {
    const mockProduct = { id: 1, title: "Test Product", price: 99.99 };
    mock.onGet(`${API_URL}/products/1`).reply(200, mockProduct);

    const product = await getProductById(1);
    expect(product).toEqual(mockProduct);
  });

  test("getCategories returns categories array", async () => {
    const mockCategories = ["electronics", "jewelry", "men's clothing"];
    mock.onGet(`${API_URL}/products/categories`).reply(200, mockCategories);

    const categories = await getCategories();
    expect(categories).toEqual(mockCategories);
  });

  test("handles API errors gracefully", async () => {
    mock.onGet(`${API_URL}/products`).networkError();

    await expect(getProducts()).rejects.toThrow();
  });
});
