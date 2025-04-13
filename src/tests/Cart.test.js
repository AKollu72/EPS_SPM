import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import Cart from '../pages/Cart';
import { MemoryRouter, useNavigate } from 'react-router-dom';

// Mock the useNavigate hook
jest.mock('react-router-dom', () => {
  const original = jest.requireActual('react-router-dom');
  return {
    ...original,
    useNavigate: jest.fn(),
  };
});

describe('Cart Component', () => {
  const mockNavigate = jest.fn();
  const sampleCart = [
    { id: 1, name: 'Product 1', price: 10.99, image: 'img1.jpg' },
    { id: 2, name: 'Product 2', price: 20.5, image: 'img2.jpg' },
  ];

  beforeEach(() => {
    useNavigate.mockReturnValue(mockNavigate);
    mockNavigate.mockClear();
  });

  test('renders empty cart message', () => {
    render(<Cart cart={[]} setCart={jest.fn()} />, { wrapper: MemoryRouter });
    expect(screen.getByText(/your cart is empty/i)).toBeInTheDocument();
  });

  test('displays items in the cart', () => {
    render(<Cart cart={sampleCart} setCart={jest.fn()} />, { wrapper: MemoryRouter });

    expect(screen.getByText(/product 1/i)).toBeInTheDocument();
    expect(screen.getByText(/product 2/i)).toBeInTheDocument();
    expect(screen.getByText(/total: \$31.49/i)).toBeInTheDocument(); // 10.99 + 20.50
  });

  test('removes item from cart on button click', () => {
    const setCartMock = jest.fn();
    render(<Cart cart={sampleCart} setCart={setCartMock} />, { wrapper: MemoryRouter });

    const removeButtons = screen.getAllByText(/remove/i);
    fireEvent.click(removeButtons[0]);

    expect(setCartMock).toHaveBeenCalledWith([{ id: 2, name: 'Product 2', price: 20.5, image: 'img2.jpg' }]);
  });

  test('navigates to checkout on button click', () => {
    const setCartMock = jest.fn();
    render(<Cart cart={sampleCart} setCart={setCartMock} />, { wrapper: MemoryRouter });

    const checkoutButton = screen.getByText(/proceed to checkout/i);
    fireEvent.click(checkoutButton);

    expect(mockNavigate).toHaveBeenCalledWith('/checkout', {
      state: { clearCart: expect.any(Function) },
    });
  });
});
