import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import ShoppingCart from '../components/ShoppingCart';

describe('ShoppingCart Component', () => {
  const dummyCart = [
    { id: '1', name: 'Product One', price: 100, image: 'image1.jpg' },
    { id: '2', name: 'Product Two', price: 200, image: 'image2.jpg' }
  ];

  const mockSetCart = jest.fn();

  test('renders cart items and total', () => {
    render(
      <MemoryRouter>
        <ShoppingCart cart={dummyCart} setCart={mockSetCart} />
      </MemoryRouter>
    );

    // Check if product names are rendered
    expect(screen.getByText(/Product One/i)).toBeInTheDocument();
    expect(screen.getByText(/Product Two/i)).toBeInTheDocument();

    // Check if total price is rendered
    expect(screen.getByText(/Total: \$300.00/i)).toBeInTheDocument();
  });

  test('renders empty cart message', () => {
    render(
      <MemoryRouter>
        <ShoppingCart cart={[]} setCart={mockSetCart} />
      </MemoryRouter>
    );

    expect(screen.getByText(/Your cart is empty/i)).toBeInTheDocument();
  });

  test('calls setCart when Remove button clicked', () => {
    render(
      <MemoryRouter>
        <ShoppingCart cart={dummyCart} setCart={mockSetCart} />
      </MemoryRouter>
    );

    // Click "Remove" button for first item
    const removeButtons = screen.getAllByRole('button', { name: /remove/i });
    fireEvent.click(removeButtons[0]);

    expect(mockSetCart).toHaveBeenCalled();
  });
});
