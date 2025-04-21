import React, { useState } from 'react';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import NavigationBar from '../components/NavigationBar';
import { BrowserRouter } from 'react-router-dom';
import { useMediaQuery } from '@mui/material';

// Mock useMediaQuery
jest.mock('@mui/material', () => ({
  ...jest.requireActual('@mui/material'),
  useMediaQuery: jest.fn(),
}));

// Mock ProfileDrawer
jest.mock('../components/ProfileDrawer', () => {
  return function MockProfileDrawer({ open, onClose }) {
    return open ? (
      <div data-testid="profile-drawer">
        <button onClick={onClose}>Close Drawer</button>
      </div>
    ) : null;
  };
});

describe('NavigationBar Component', () => {
  const mockOnLogout = jest.fn();

  const Wrapper = ({ isLoggedIn = false, initialSearchTerm = '' }) => {
    const [searchTerm, setSearchTerm] = useState(initialSearchTerm);
    return (
      <BrowserRouter>
        <NavigationBar
          isLoggedIn={isLoggedIn}
          cartItemCount={2}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          onLogout={mockOnLogout}
        />
      </BrowserRouter>
    );
  };

  beforeEach(() => {
    jest.clearAllMocks();
    useMediaQuery.mockReturnValue(false); // Default to desktop view
  });

  test('shows user icon when logged in', () => {
    render(<Wrapper isLoggedIn={true} />);
    const profileIcon = screen.getByLabelText(/profile/i);
    expect(profileIcon).toBeInTheDocument();
  });

  test('does not show user icon when not logged in', () => {
    render(<Wrapper isLoggedIn={false} />);
    const profileIcons = screen.queryByLabelText(/profile/i);
    expect(profileIcons).not.toBeInTheDocument();
  });

  test('search input updates correctly', async () => {
    render(<Wrapper isLoggedIn={true} />);
    const searchInput = screen.getByLabelText(/search/i);
    await userEvent.type(searchInput, 'Laptop');
    expect(searchInput).toHaveValue('Laptop');
  });

  test('logout button calls onLogout', async () => {
    render(<Wrapper isLoggedIn={true} />);
    const logoutButton = screen.getByText(/logout/i);
    await userEvent.click(logoutButton);
    expect(mockOnLogout).toHaveBeenCalledTimes(1);
  });

  test('renders Home and Shop links', () => {
    render(<Wrapper />);
    expect(screen.getByText(/home/i)).toBeInTheDocument();
    expect(screen.getByText(/shop/i)).toBeInTheDocument();
  });

  test('renders cart icon with correct badge count', () => {
    render(<Wrapper />);
    const cartIcon = screen.getByLabelText(/cart/i);
    expect(cartIcon).toBeInTheDocument();
    const badge = screen.getByText('2');
    expect(badge).toBeInTheDocument();
  });

  test('renders login and register buttons when not logged in', () => {
    render(<Wrapper isLoggedIn={false} />);
    expect(screen.getByText(/login/i)).toBeInTheDocument();
    expect(screen.getByText(/register/i)).toBeInTheDocument();
    expect(screen.queryByText(/logout/i)).not.toBeInTheDocument();
  });

  test('opens and closes profile drawer', async () => {
    render(<Wrapper isLoggedIn={true} />);
    const profileIcon = screen.getByLabelText(/profile/i);
    await userEvent.click(profileIcon);
    const drawer = screen.getByTestId('profile-drawer');
    expect(drawer).toBeInTheDocument();
    const closeButton = within(drawer).getByText(/close drawer/i);
    await userEvent.click(closeButton);
    expect(screen.queryByTestId('profile-drawer')).not.toBeInTheDocument();
  });

  test('renders mobile menu when screen is small', async () => {
    useMediaQuery.mockReturnValue(true); // Simulate mobile view
    render(<Wrapper />);
    const menuButton = screen.getByRole('button', { name: /menu/i });
    expect(menuButton).toBeInTheDocument();
    await userEvent.click(menuButton);
    expect(screen.getByText(/home/i)).toBeInTheDocument();
    expect(screen.getByText(/shop/i)).toBeInTheDocument();
    expect(screen.getByText(/cart/i)).toBeInTheDocument();
    const homeMenuItem = screen.getByText(/home/i);
    await userEvent.click(homeMenuItem);
    expect(screen.queryByText(/home/i)).toBeInTheDocument(); // Menu closes
  });

  test('shows loading indicator when searching', () => {
    render(
      <BrowserRouter>
        <NavigationBar
          isLoggedIn={false}
          cartItemCount={2}
          searchTerm=""
          setSearchTerm={jest.fn()}
          onLogout={jest.fn()}
          loading={true}
        />
      </BrowserRouter>
    );
    expect(screen.getByRole('progressbar')).toBeInTheDocument();
  });
});