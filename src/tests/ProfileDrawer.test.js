import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import ProductCard from "../components/ProductCard";
import { BrowserRouter as Router } from "react-router-dom";
import '@testing-library/jest-dom/extend-expect';

// Mock the addToCart function
const mockAddToCart = jest.fn();

// Sample product data
const mockProduct = {
  _id: "12345",
  name: "Test Product",
  description: "This is a test product",
  price: 19.99,
  image: "https://via.placeholder.com/150",
};

describe("ProductCard", () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  it("renders product details correctly", () => {
    render(
      <Router>
        <ProductCard product={mockProduct} addToCart={mockAddToCart} />
      </Router>
    );

    // Check if the product name is rendered
    expect(screen.getByText(mockProduct.name)).toBeInTheDocument();

    // Check if the product description is rendered
    expect(screen.getByText(mockProduct.description)).toBeInTheDocument();

    // Check if the price is rendered
    expect(screen.getByText(`$${mockProduct.price.toFixed(2)}`)).toBeInTheDocument();

    // Check if the image is rendered correctly
    const image = screen.getByAltText(mockProduct.name);
    expect(image).toHaveAttribute('src', mockProduct.image);
    expect(image).toHaveAttribute('loading', 'eager');
  });

  it("calls addToCart when 'Add to Cart' button is clicked", () => {
    render(
      <Router>
        <ProductCard product={mockProduct} addToCart={mockAddToCart} />
      </Router>
    );

    // Find the 'Add to Cart' button and click it
    const addToCartButton = screen.getByText("Add to Cart");
    fireEvent.click(addToCartButton);

    // Ensure addToCart is called with the correct product
    expect(mockAddToCart).toHaveBeenCalledWith(mockProduct);
    expect(mockAddToCart).toHaveBeenCalledTimes(1);  // Check if it was called exactly once
  });

  it("navigates to the product details page when the card is clicked", () => {
    // Mock the useNavigate hook from 'react-router-dom'
    const navigateMock = jest.fn();
    jest.spyOn(require('react-router-dom'), 'useNavigate').mockReturnValue(navigateMock);

    render(
      <Router>
        <ProductCard product={mockProduct} addToCart={mockAddToCart} />
      </Router>
    );

    // Simulate a click on the card (not on a button)
    const cardElement = screen.getByRole("button");  // The entire Card is clickable
    fireEvent.click(cardElement);

    // Ensure the navigate function was called with the correct path
    expect(navigateMock).toHaveBeenCalledWith(`/product/${mockProduct._id}`);
  });

  it("does not navigate when 'Add to Cart' button is clicked", () => {
    // Mock the useNavigate hook from 'react-router-dom'
    const navigateMock = jest.fn();
    jest.spyOn(require('react-router-dom'), 'useNavigate').mockReturnValue(navigateMock);

    render(
      <Router>
        <ProductCard product={mockProduct} addToCart={mockAddToCart} />
      </Router>
    );

    // Find and click the 'Add to Cart' button
    const addToCartButton = screen.getByText("Add to Cart");
    fireEvent.click(addToCartButton);

    // Ensure the navigate function was not called
    expect(navigateMock).not.toHaveBeenCalled();
  });

  it("calls handleViewDetails when the 'View Details' button is clicked", () => {
    // Mock the useNavigate hook from 'react-router-dom'
    const navigateMock = jest.fn();
    jest.spyOn(require('react-router-dom'), 'useNavigate').mockReturnValue(navigateMock);

    render(
      <Router>
        <ProductCard product={mockProduct} addToCart={mockAddToCart} />
      </Router>
    );

    // Find and click the 'View Details' button
    const viewDetailsButton = screen.getByText("View Details");
    fireEvent.click(viewDetailsButton);

    // Ensure navigate was called with the correct product ID
    expect(navigateMock).toHaveBeenCalledWith(`/product/${mockProduct._id}`);
  });
});