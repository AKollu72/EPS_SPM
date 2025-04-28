import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import ResetPassword from '../pages/ResetPassword';

describe('ResetPassword Component', () => {
  test('renders ResetPassword form correctly', () => {
    render(
      <MemoryRouter>
        <ResetPassword />
      </MemoryRouter>
    );

    // Check if heading is visible
    expect(screen.getByRole('heading', { name: /Reset Password/i })).toBeInTheDocument();

    // Check if Email, New Password, Confirm New Password fields are present
    expect(screen.getByLabelText(/Email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/New Password/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Confirm New Password/i)).toBeInTheDocument();

    // Check if Reset Password button is present
    expect(screen.getByRole('button', { name: /Reset Password/i })).toBeInTheDocument();
  });

  test('allows typing into email and password fields', () => {
    render(
      <MemoryRouter>
        <ResetPassword />
      </MemoryRouter>
    );

    const emailInput = screen.getByLabelText(/Email/i);
    const passwordInput = screen.getByLabelText(/New Password/i);
    const confirmPasswordInput = screen.getByLabelText(/Confirm New Password/i);

    fireEvent.change(emailInput, { target: { value: 'test@example.com' } });
    fireEvent.change(passwordInput, { target: { value: 'password123' } });
    fireEvent.change(confirmPasswordInput, { target: { value: 'password123' } });

    expect(emailInput.value).toBe('test@example.com');
    expect(passwordInput.value).toBe('password123');
    expect(confirmPasswordInput.value).toBe('password123');
  });

  test('toggles password visibility', () => {
    render(
      <MemoryRouter>
        <ResetPassword />
      </MemoryRouter>
    );

    // Find the password visibility toggle buttons
    const toggleButtons = screen.getAllByLabelText(/toggle password visibility/i);

    fireEvent.click(toggleButtons[0]); // For New Password
    fireEvent.click(toggleButtons[1]); // For Confirm New Password

    expect(toggleButtons.length).toBe(2);
  });
});
