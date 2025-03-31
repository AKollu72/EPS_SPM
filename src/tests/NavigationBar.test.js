import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import NavigationBar from '../components/NavigationBar';
import '@testing-library/jest-dom';
import userEvent from '@testing-library/user-event';

jest.mock('axios'); // Mock axios to avoid real API calls

describe('NavigationBar Component', () => {
  beforeEach(() => {
    localStorage.clear(); // Clear localStorage before each test
  });

  test('renders navigation bar with logo and links', () => {
    render(
      <MemoryRouter>
        <NavigationBar cartItemCount={0} />
      </MemoryRouter>
    );

    expect(screen.getByText(/Electronic Product Store/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Home/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Shop/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Login/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Register/i })).toBeInTheDocument();
  });

  test('displays the correct cart item count', () => {
    render(
      <MemoryRouter>
        <NavigationBar cartItemCount={5} />
      </MemoryRouter>
    );

    expect(screen.getByText('5')).toBeInTheDocument();
  });

  test('shows user icon when logged in', () => {
    localStorage.setItem('MERNEcommerceToken', 'testToken');
    render(
      <MemoryRouter>
        <NavigationBar cartItemCount={2} />
      </MemoryRouter>
    );

    expect(screen.getByTestId('profile-icon')).toBeInTheDocument();
  });

  test('logs out user when logout button is clicked', async () => {
    localStorage.setItem('MERNEcommerceToken', 'testToken');
    render(
      <MemoryRouter>
        <NavigationBar cartItemCount={2} />
      </MemoryRouter>
    );

    const logoutButton = screen.getByText(/Logout/i);
    await userEvent.click(logoutButton);

    await waitFor(() => {
      expect(localStorage.getItem('MERNEcommerceToken')).toBeNull();
    });

    expect(screen.getByText(/Login/i)).toBeInTheDocument();
  });

  test('search input updates correctly', async () => {
    render(
      <MemoryRouter>
        <NavigationBar cartItemCount={0} />
      </MemoryRouter>
    );

    const searchInput = screen.getByPlaceholderText(/Search for a product.../i);
    await userEvent.type(searchInput, 'Laptop');

    expect(searchInput).toHaveValue('Laptop');
  });
});
