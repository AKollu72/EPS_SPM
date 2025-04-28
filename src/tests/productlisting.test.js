import { render, screen } from '@testing-library/react';
import ProductListing from '../components/ProductListing';
import { MemoryRouter } from 'react-router-dom'; // Only needed if ProductCard uses navigate (safe to wrap)

describe('ProductListing Component', () => {
  const dummyProducts = [
    { id: '1', name: 'Product One', price: 100 },
    { id: '2', name: 'Product Two', price: 200 }
  ];

  const mockAddToCart = jest.fn();

  test('renders list of products', () => {
    render(
      <MemoryRouter>
        <ProductListing products={dummyProducts} addToCart={mockAddToCart} />
      </MemoryRouter>
    );

    // Check if both product names appear on screen
    expect(screen.getByText(/Product One/i)).toBeInTheDocument();
    expect(screen.getByText(/Product Two/i)).toBeInTheDocument();
  });
});
