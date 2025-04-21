import React from 'react';
import { render, screen, fireEvent, waitFor, act } from '@testing-library/react';
import { BrowserRouter as Router } from 'react-router-dom';
import axios from 'axios';
import ProductDetails from '../pages/ProductDetails';

// Mock useNavigate and useParams hooks
jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useNavigate: () => jest.fn(),
  useParams: () => ({ id: '1' }), // Mock the id parameter
}));

// Mock axios for API calls
jest.mock('axios');

describe('ProductDetails Component', () => {
  const mockAddToCart = jest.fn();

  const sampleProduct = {
    _id: '1',
    name: 'Sample Product',
    brand: 'Brand A',
    category: 'Category A',
    price: 100,
    description: 'This is a sample product description.',
    image: 'https://example.com/product1.jpg',
    stock: 10,
    rating: 4,
    numReviews: 5,
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('displays error message when there is an error', async () => {
    axios.get.mockRejectedValue(new Error('Failed to load product details'));

    await act(async () => {
      render(
        <Router>
          <ProductDetails addToCart={mockAddToCart} />
        </Router>
      );
    });

    await waitFor(() => {
      expect(screen.getByText(/Error loading product details/i)).toBeInTheDocument();
    });
  });

  test('renders product details when data is fetched successfully', async () => {
    axios.get.mockResolvedValue({ data: sampleProduct });

    await act(async () => {
      render(
        <Router>
          <ProductDetails addToCart={mockAddToCart} />
        </Router>
      );
    });

    await waitFor(() => {
      expect(screen.getAllByText(/Sample Product/i)[0]).toBeInTheDocument();
      expect(screen.getAllByText(/Brand: Brand A/i)[0]).toBeInTheDocument();
      expect(screen.getAllByText(/Category: Category A/i)[0]).toBeInTheDocument();
      expect(screen.getByText(/\$100/i)).toBeInTheDocument();
      expect(screen.getByText(/This is a sample product description./i)).toBeInTheDocument();
      expect(screen.getByText(/10 Available/i)).toBeInTheDocument();
      expect(screen.getByText(/\(5 Reviews\)/i)).toBeInTheDocument();
    });
  });

  test('handles add to cart functionality', async () => {
    axios.get.mockResolvedValue({ data: sampleProduct });

    await act(async () => {
      render(
        <Router>
          <ProductDetails addToCart={mockAddToCart} />
        </Router>
      );
    });

    await waitFor(() => {
      const addToCartButton = screen.getByRole('button', { name: /Add to Cart/i });
      fireEvent.click(addToCartButton);
      expect(mockAddToCart).toHaveBeenCalledWith(sampleProduct);
    });
  });

});
