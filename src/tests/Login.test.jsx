import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import Login from '../pages/Login';
import axios from 'axios';
import '@testing-library/jest-dom';

// Mock axios
jest.mock('axios');

// Create a Material-UI theme
const theme = createTheme({
  palette: {
    primary: {
      main: '#2874f0',
    },
    secondary: {
      main: '#f50057',
    },
  },
  typography: {
    fontFamily: 'Poppins, sans-serif',
  },
});

describe('Login Component', () => {
  beforeEach(() => {
    localStorage.clear(); // Clear localStorage before each test
    jest.clearAllMocks(); // Clear all mocks
  });

  // Helper function to get the password input field
  const getPasswordInput = () => {
    const passwordElements = screen.getAllByLabelText(/password/i);
    // Filter to find the input element (ignore the button)
    return passwordElements.find((element) => element.tagName.toLowerCase() === 'input');
  };

  // Test 1: Render the Login component
  it('renders the login form', () => {
    render(
      <ThemeProvider theme={theme}>
        <MemoryRouter>
          <Login />
        </MemoryRouter>
      </ThemeProvider>
    );

    screen.debug(); // Logs the rendered DOM to the console

    // Check if the form elements are rendered
    expect(screen.getByRole('textbox', { name: /email/i })).toBeInTheDocument();
    expect(getPasswordInput()).toBeInTheDocument(); // Use the helper function
    expect(screen.getByRole('button', { name: /login/i })).toBeInTheDocument();
  });

  // Test 2: Validate email and password input fields
  it('allows entering email and password', () => {
    render(
      <ThemeProvider theme={theme}>
        <MemoryRouter>
          <Login />
        </MemoryRouter>
      </ThemeProvider>
    );

    const emailInput = screen.getByRole('textbox', { name: /email/i });
    const passwordInput = getPasswordInput(); // Use the helper function

    // Simulate user input
    fireEvent.change(emailInput, { target: { value: 'test@example.com' } });
    fireEvent.change(passwordInput, { target: { value: 'password123' } });

    // Check if the input values are updated
    expect(emailInput.value).toBe('test@example.com');
    expect(passwordInput.value).toBe('password123');
  });

  // Test 3: Toggle password visibility
  it('toggles password visibility', () => {
    render(
      <ThemeProvider theme={theme}>
        <MemoryRouter>
          <Login />
        </MemoryRouter>
      </ThemeProvider>
    );

    const passwordInput = getPasswordInput(); // Use the helper function
    const toggleButton = screen.getByRole('button', { name: /toggle password visibility/i });

    // Password should be hidden by default
    expect(passwordInput).toHaveAttribute('type', 'password');

    // Click the toggle button
    fireEvent.click(toggleButton);

    // Password should be visible
    expect(passwordInput).toHaveAttribute('type', 'text');
  });

  // Test 4: Handle successful login
  it('handles successful login', async () => {
    render(
      <ThemeProvider theme={theme}>
        <MemoryRouter>
          <Login />
        </MemoryRouter>
      </ThemeProvider>
    );

    // Mock a successful API response
    axios.post.mockResolvedValueOnce({
      data: { token: 'fake-token' },
    });

    const emailInput = screen.getByRole('textbox', { name: /email/i });
    const passwordInput = getPasswordInput(); // Use the helper function
    const loginButton = screen.getByRole('button', { name: /login/i });

    // Simulate user input
    fireEvent.change(emailInput, { target: { value: 'test@example.com' } });
    fireEvent.change(passwordInput, { target: { value: 'password123' } });

    // Simulate form submission
    fireEvent.click(loginButton);

    // Wait for the loading state to resolve
    await waitFor(() => {
      expect(axios.post).toHaveBeenCalledWith(
        'https://mern-stack-ecommerce-app-h5wb.onrender.com/api/auth/login',
        { email: 'test@example.com', password: 'password123' }
      );
    });

    // Check if the token is saved in localStorage
    expect(localStorage.getItem('MERNEcommerceToken')).toBe('fake-token');
  });

  // Test 5: Handle login error
  it('displays error message on login failure', async () => {
    render(
      <ThemeProvider theme={theme}>
        <MemoryRouter>
          <Login />
        </MemoryRouter>
      </ThemeProvider>
    );

    // Mock a failed API response
    axios.post.mockRejectedValueOnce({
      response: { data: { msg: 'Invalid credentials' } },
    });

    const emailInput = screen.getByRole('textbox', { name: /email/i });
    const passwordInput = getPasswordInput(); // Use the helper function
    const loginButton = screen.getByRole('button', { name: /login/i });

    // Simulate user input
    fireEvent.change(emailInput, { target: { value: 'test@example.com' } });
    fireEvent.change(passwordInput, { target: { value: 'wrongpassword' } });

    // Simulate form submission
    fireEvent.click(loginButton);

    // Wait for the error message to appear
    await waitFor(() => {
      expect(screen.getByText('Invalid credentials')).toBeInTheDocument();
    });
  });
});
