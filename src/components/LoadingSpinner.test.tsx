
import React from "react";
import { render, screen } from "@testing-library/react";
import LoadingSpinner from "./LoadingSpinner";

describe("LoadingSpinner Component", () => {
  test("renders loading message", () => {
    render(<LoadingSpinner />);
    const loadingText = screen.getByText(/Carregando produtos.../i);
    expect(loadingText).toBeInTheDocument();
  });

  test("has spinner element with correct class", () => {
    render(<LoadingSpinner />);
    const spinnerContainer = screen
      .getByText(/Carregando produtos.../i)
      .closest(".spinner-container");
    expect(spinnerContainer).toBeInTheDocument();

    const spinner = spinnerContainer?.querySelector(".loading-spinner");
    expect(spinner).toBeInTheDocument();
  });
});
