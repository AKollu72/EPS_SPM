import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, useNavigate } from 'react-router-dom';
import OrderSuccess from '../pages/OrderSuccess';

// Mock useNavigate from react-router-dom
jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useNavigate: jest.fn(),
}));

describe('OrderSuccess Component', () => {
  test('renders success message', () => {
    render(
      <MemoryRouter>
        <OrderSuccess clearCart={jest.fn()} />
      </MemoryRouter>
    );

    expect(screen.getByText(/🎉 Order Placed Successfully!/i)).toBeInTheDocument();
    expect(screen.getByText(/Thank you for shopping with us./i)).toBeInTheDocument();
  });

  test('calls clearCart on mount', () => {
    const clearCartMock = jest.fn();

    render(
      <MemoryRouter>
        <OrderSuccess clearCart={clearCartMock} />
      </MemoryRouter>
    );

    expect(clearCartMock).toHaveBeenCalledTimes(1);
  });

  test('navigates to /shop when "Continue Shopping" button is clicked', async () => {
    const navigateMock = jest.fn();
    useNavigate.mockReturnValue(navigateMock);
    const user = userEvent.setup();

    render(
      <MemoryRouter>
        <OrderSuccess clearCart={jest.fn()} />
      </MemoryRouter>
    );

    const button = screen.getByRole('button', { name: /Continue Shopping/i });
    await user.click(button);

    expect(navigateMock).toHaveBeenCalledWith('/shop');
  });
});
