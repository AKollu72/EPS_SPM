import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import ForgotPassword from '../pages/ForgotPassword';

describe('ForgotPassword Component', () => {
  test('renders ForgotPassword form', () => {
    render(
      <MemoryRouter>
        <ForgotPassword />
      </MemoryRouter>
    );

    // Check if heading is present
    expect(screen.getByRole('heading', { name: /Forgot Password/i })).toBeInTheDocument();

    // Check if Email field is present
    expect(screen.getByLabelText(/Email/i)).toBeInTheDocument();

    // Check if Verify Email button is present
    expect(screen.getByRole('button', { name: /Verify Email/i })).toBeInTheDocument();
  });

  test('allows typing into email field', () => {
    render(
      <MemoryRouter>
        <ForgotPassword />
      </MemoryRouter>
    );

    const emailInput = screen.getByLabelText(/Email/i);
    fireEvent.change(emailInput, { target: { value: 'test@example.com' } });

    expect(emailInput.value).toBe('test@example.com');
  });
});
