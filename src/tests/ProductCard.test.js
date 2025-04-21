import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ProductCard from '../components/ProductCard';
import { BrowserRouter as Router } from 'react-router-dom';
import '@testing-library/jest-dom';

// Mock react-router-dom
const mockNavigate = jest.fn();
jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useNavigate: () => mockNavigate,
}));

// Mock the addToCart and updateCart functions
const mockAddToCart = jest.fn();
const mockUpdateCart = jest.fn();

// Sample product data
const mockProduct = {
  _id: '12345',
  name: 'Test Product',
  description: 'This is a test product',
  price: 19.99,
  image: 'https://via.placeholder.com/150',
};

describe('ProductCard', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders product details correctly', () => {
    render(
      <Router>
        <ProductCard product={mockProduct} addToCart={mockAddToCart} updateCart={mockUpdateCart} />
      </Router>
    );

    expect(screen.getByText(mockProduct.name)).toBeInTheDocument();
    expect(screen.getByText(mockProduct.description)).toBeInTheDocument();
    expect(screen.getByText(`$${mockProduct.price.toFixed(2)}`)).toBeInTheDocument();
    const image = screen.getByAltText(mockProduct.name);
    expect(image).toHaveAttribute('src', mockProduct.image);
    expect(image).toHaveAttribute('loading', 'eager');
  });

  it('calls addToCart when "Add to Cart" button is clicked', async () => {
    render(
      <Router>
        <ProductCard product={mockProduct} addToCart={mockAddToCart} updateCart={mockUpdateCart} />
      </Router>
    );

    const addToCartButton = screen.getByText('Add to Cart');
    await userEvent.click(addToCartButton);

    expect(mockAddToCart).toHaveBeenCalledWith(mockProduct);
    expect(mockAddToCart).toHaveBeenCalledTimes(1);
  });

  it('navigates to the product details page when the card is clicked', async () => {
    render(
      <Router>
        <ProductCard product={mockProduct} addToCart={mockAddToCart} updateCart={mockUpdateCart} />
      </Router>
    );

    const cardElement = screen.getByText(mockProduct.name).parentElement;
    await userEvent.click(cardElement);

    expect(mockNavigate).toHaveBeenCalledWith(`/product/${mockProduct._id}`);
    expect(mockNavigate).toHaveBeenCalledTimes(1);
  });

  it('does not navigate when "Add to Cart" button is clicked', async () => {
    render(
      <Router>
        <ProductCard product={mockProduct} addToCart={mockAddToCart} updateCart={mockUpdateCart} />
      </Router>
    );

    const addToCartButton = screen.getByText('Add to Cart');
    await userEvent.click(addToCartButton);

    expect(mockNavigate).not.toHaveBeenCalled();
    expect(mockAddToCart).toHaveBeenCalledWith(mockProduct);
  });

  it('calls handleViewDetails when the "View Details" button is clicked', async () => {
    render(
      <Router>
        <ProductCard product={mockProduct} addToCart={mockAddToCart} updateCart={mockUpdateCart} />
      </Router>
    );

    const viewDetailsButton = screen.getByText('View Details');
    await userEvent.click(viewDetailsButton);

    expect(mockNavigate).toHaveBeenCalledWith(`/product/${mockProduct._id}`);
    expect(mockNavigate).toHaveBeenCalledTimes(1);
  });
});