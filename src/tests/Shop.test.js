import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Shop from '../pages/Shop';

describe('Shop Component', () => {
  const dummyProducts = [
    {
      _id: '1',
      name: 'Product One',
      category: 'mobile',
      price: 100,
      image: 'image1.jpg'
    },
    {
      _id: '2',
      name: 'Product Two',
      category: 'headphones',
      price: 200,
      image: 'image2.jpg'
    }
  ];

  const mockAddToCart = jest.fn();
  const mockUpdateCart = jest.fn();

  test('renders Shop page with products', () => {
    render(
      <MemoryRouter>
        <Shop
          products={dummyProducts}
          addToCart={mockAddToCart}
          updateCart={mockUpdateCart}
          loading={false}
          searchTerm=""
        />
      </MemoryRouter>
    );

    // Check heading
    expect(screen.getByRole('heading', { name: /shop/i })).toBeInTheDocument();

    // Check product names are visible
    expect(screen.getByText(/Product One/i)).toBeInTheDocument();
    expect(screen.getByText(/Product Two/i)).toBeInTheDocument();
  });

  test('shows loading indicator when loading', () => {
    render(
      <MemoryRouter>
        <Shop
          products={[]}
          addToCart={mockAddToCart}
          updateCart={mockUpdateCart}
          loading={true}
          searchTerm=""
        />
      </MemoryRouter>
    );

    // Check if loading spinner is present
    expect(screen.getByRole('progressbar')).toBeInTheDocument();
  });

  test('displays message when no products match filters', () => {
    render(
      <MemoryRouter>
        <Shop
          products={[]}
          addToCart={mockAddToCart}
          updateCart={mockUpdateCart}
          loading={false}
          searchTerm="nonexistent"
        />
      </MemoryRouter>
    );

    // Check for "No products match your filters." message
    expect(screen.getByText(/No products match your filters/i)).toBeInTheDocument();
  });
});
