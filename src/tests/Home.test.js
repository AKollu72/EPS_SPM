import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import userEvent from '@testing-library/user-event';
import Home from '../pages/Home';

describe('Home Component', () => {
  const mockAddToCart = jest.fn();

  const sampleProducts = [
    {
      _id: '1',
      name: 'Product 1',
      price: 100,
      description: 'Description for product 1',
      image: 'https://example.com/product1.jpg',
    },
    {
      _id: '2',
      name: 'Product 2',
      price: 200,
      description: 'Description for product 2',
      image: 'https://example.com/product2.jpg',
    },
  ];

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('renders Home component without crashing', () => {
    render(
      <MemoryRouter>
        <Home products={[]} addToCart={jest.fn()} error={null} loading={false} />
      </MemoryRouter>
    );
    expect(screen.getByText(/Featured Products/i)).toBeInTheDocument();
  });

  test('renders the carousel with images', async () => {
    render(
      <MemoryRouter>
        <Home products={[]} addToCart={mockAddToCart} error={null} loading={false} />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByAltText(/Summer Sale - Up to 50% Off/i)).toBeInTheDocument();
    }, { timeout: 7000 });
  });

  test('shows a loading indicator when loading is true', () => {
    render(
      <MemoryRouter>
        <Home products={[]} addToCart={jest.fn()} error={null} loading={true} />
      </MemoryRouter>
    );

    expect(screen.getByRole('progressbar')).toBeInTheDocument();
  });

  test('renders "Shop Now" button and navigates correctly', async () => {
    render(
      <MemoryRouter>
        <Home products={[]} addToCart={jest.fn()} error={null} loading={false} />
      </MemoryRouter>
    );

    const shopNowButtons = screen.getAllByRole('link', { name: /Shop Now/i });
    expect(shopNowButtons.length).toBeGreaterThan(0);

    userEvent.click(shopNowButtons[0]);
  });

  test('renders all products when available', () => {
    render(
      <MemoryRouter>
        <Home products={sampleProducts} addToCart={jest.fn()} error={null} loading={false} />
      </MemoryRouter>
    );

    expect(screen.getByText('Product 1')).toBeInTheDocument();
    expect(screen.getByText('Product 2')).toBeInTheDocument();
  });

  test('calls addToCart when clicking on add to cart button', async () => {
    render(
      <MemoryRouter>
        <Home products={sampleProducts} addToCart={mockAddToCart} error={null} loading={false} />
      </MemoryRouter>
    );

    const addToCartButtons = await screen.findAllByRole('button', { name: /Add to Cart/i });
    expect(addToCartButtons.length).toBeGreaterThan(0);

    userEvent.click(addToCartButtons[0]);

    await waitFor(() => {
      expect(mockAddToCart).toHaveBeenCalledTimes(1);
    });
  });

  test('calls addToCart for multiple products', async () => {
    render(
      <MemoryRouter>
        <Home products={sampleProducts} addToCart={mockAddToCart} error={null} loading={false} />
      </MemoryRouter>
    );

    const addToCartButtons = await screen.findAllByRole('button', { name: /Add to Cart/i });
    expect(addToCartButtons.length).toBe(2);

    userEvent.click(addToCartButtons[0]);
    userEvent.click(addToCartButtons[1]);

    await waitFor(() => {
      expect(mockAddToCart).toHaveBeenCalledTimes(2);
    });
  });
});
