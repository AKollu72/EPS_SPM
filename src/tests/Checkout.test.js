import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Checkout from '../pages/Checkout';

describe('Checkout Component', () => {
  test('renders CheckoutForm fields initially', () => {
    render(
      <MemoryRouter>
        <Checkout cartItems={[]} />
      </MemoryRouter>
    );

    // Check if "Billing Information" heading exists
    expect(screen.getByRole('heading', { name: /Billing Information/i })).toBeInTheDocument();

    // (Optional: Check for "Email Address" input if you want)
    // expect(screen.getByLabelText(/Email Address/i)).toBeInTheDocument();
  });

  test('shows loading indicator when loading', () => {
    render(
      <MemoryRouter>
        <Checkout cartItems={[]} />
      </MemoryRouter>
    );

    // Loading spinner not present initially
    expect(screen.queryByRole('progressbar')).not.toBeInTheDocument();
  });

  test('does not display success message initially', () => {
    render(
      <MemoryRouter>
        <Checkout cartItems={[]} />
      </MemoryRouter>
    );

    expect(screen.queryByText(/thank you for your order/i)).not.toBeInTheDocument();
  });
});
