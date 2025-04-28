import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom'; // Needed because OrderConfirmation uses useNavigate
import OrderConfirmation from '../components/OrderConfirmation';

describe('OrderConfirmation Component', () => {
  test('renders OrderConfirmation page correctly', () => {
    render(
      <MemoryRouter>
        <OrderConfirmation />
      </MemoryRouter>
    );

    // Check if "Order Successful!" text is rendered
    const successText = screen.getByText(/Order Successful!/i);
    expect(successText).toBeInTheDocument();

    // Check if "Thank you for your purchase." text is rendered
    const thankYouText = screen.getByText(/thank you for your purchase/i);
    expect(thankYouText).toBeInTheDocument();

    // Check if "Continue Shopping" button is rendered
    const button = screen.getByRole('button', { name: /continue shopping/i });
    expect(button).toBeInTheDocument();
  });
});
