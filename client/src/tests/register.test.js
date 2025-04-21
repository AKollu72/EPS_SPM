import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Register from '../pages/Register';
import axios from 'axios';
import { MemoryRouter } from 'react-router-dom';

// Mock axios
jest.mock('axios');

describe('Register Component', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    delete window.location;
    window.location = { href: '' };
    localStorage.clear();
  });

  test('renders the registration form', () => {
    render(<Register />, { wrapper: MemoryRouter });

    expect(screen.getByLabelText(/name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();

    const passwordFields = screen.getAllByLabelText(/password/i);
    expect(passwordFields[0]).toBeInTheDocument(); // Password
    expect(passwordFields[1]).toBeInTheDocument(); // Confirm Password

    expect(screen.getByRole('button', { name: /register/i })).toBeInTheDocument();
  });

  test('shows error when passwords do not match', async () => {
    render(<Register />, { wrapper: MemoryRouter });

    userEvent.type(screen.getByLabelText(/name/i), 'John Doe');
    userEvent.type(screen.getByLabelText(/email/i), 'john@example.com');

    const passwordFields = screen.getAllByLabelText(/password/i);
    userEvent.type(passwordFields[0], 'password123');
    userEvent.type(passwordFields[1], 'wrongpass');

    userEvent.click(screen.getByRole('button', { name: /register/i }));

    await waitFor(() => {
      expect(
        screen.getByText((text) => text.toLowerCase().includes('failed'))
      ).toBeInTheDocument();
    });
  });

  test('submits the form successfully and stores token', async () => {
    axios.post.mockResolvedValueOnce({
      data: { token: 'fake-token' },
    });

    render(<Register />, { wrapper: MemoryRouter });

    userEvent.type(screen.getByLabelText(/name/i), 'John Doe');
    userEvent.type(screen.getByLabelText(/email/i), 'john@example.com');

    const passwordFields = screen.getAllByLabelText(/password/i);
    userEvent.type(passwordFields[0], 'password123');
    userEvent.type(passwordFields[1], 'password123');

    userEvent.click(screen.getByRole('button', { name: /register/i }));

    await waitFor(() => {
      expect(localStorage.getItem('MERNEcommerceToken')).toBe('fake-token');
    });
  });
});
