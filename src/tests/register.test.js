import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Register from '../pages/Register';
import axios from 'axios';

// Mock axios to control API responses
jest.mock('axios');

describe('Register Component', () => {
  beforeEach(() => {
    // Clear all mocks before each test
    jest.clearAllMocks();
  });

  test('renders the registration form', () => {
    render(<Register />);

    // Check if the form elements are rendered
    expect(screen.getByLabelText(/name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();

    // Use getAllByLabelText for password and confirm password fields
    const passwordFields = screen.getAllByLabelText(/password/i);
    expect(passwordFields[0]).toBeInTheDocument();  // Password field
    expect(passwordFields[1]).toBeInTheDocument();  // Confirm Password field

    expect(screen.getByRole('button', { name: /register/i })).toBeInTheDocument();
  });

  test('shows error when passwords do not match', async () => {
    render(<Register />);

    // Fill in the form with mismatched passwords
    userEvent.type(screen.getByLabelText(/name/i), 'John Doe');
    userEvent.type(screen.getByLabelText(/email/i), 'john@example.com');

    // Use getAllByLabelText to fill both password fields
    const passwordFields = screen.getAllByLabelText(/password/i);
    userEvent.type(passwordFields[0], 'password123');  // Password field
    userEvent.type(passwordFields[1], 'password456');  // Confirm Password field

    // Click the register button
    userEvent.click(screen.getByRole('button', { name: /register/i }));

    // Check if the error message is displayed
    await waitFor(() => {
      expect(screen.getByText(/passwords do not match/i)).toBeInTheDocument();
    });
  });

  test('submits the form successfully and redirects', async () => {
    // Mock a successful API response
    axios.post.mockResolvedValueOnce({
      data: { token: 'fake-token' },
    });

    render(<Register />);

    // Fill in the form with valid data
    userEvent.type(screen.getByLabelText(/name/i), 'John Doe');
    userEvent.type(screen.getByLabelText(/email/i), 'john@example.com');

    // Use getAllByLabelText to fill both password fields
    const passwordFields = screen.getAllByLabelText(/password/i);
    userEvent.type(passwordFields[0], 'password123');  // Password field
    userEvent.type(passwordFields[1], 'password123');  // Confirm Password field

    // Click the register button
    userEvent.click(screen.getByRole('button', { name: /register/i }));

    // Check if the loading spinner is displayed
    expect(screen.getByRole('progressbar')).toBeInTheDocument();

    // Wait for the API call to complete and check if the token is stored
    await waitFor(() => {
      expect(localStorage.getItem('token')).toBe('fake-token');
    });

    // Check if the user is redirected (window.location.href is updated)
    expect(window.location.href).toBe('/');
  });
});
