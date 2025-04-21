import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ProfileDrawer from '../components/ProfileDrawer';
import '@testing-library/jest-dom';
import { jwtDecode } from 'jwt-decode';

// Mock jwt-decode
jest.mock('jwt-decode', () => ({
  jwtDecode: jest.fn(),
}));

describe('ProfileDrawer Component', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    // Reset localStorage
    localStorage.clear();
  });

  it('does not render when drawer is closed', () => {
    render(<ProfileDrawer open={false} onClose={jest.fn()} />);
    expect(screen.queryByRole('complementary')).not.toBeInTheDocument();
  });

  it('shows loading state when drawer opens and token is being processed', () => {
    localStorage.setItem('MERNEcommerceToken', 'valid-token');
    jwtDecode.mockReturnValue({ user: { name: 'John Doe', email: 'john@example.com' } });

    render(<ProfileDrawer open={true} onClose={jest.fn()} />);
    expect(screen.getByRole('progressbar')).toBeInTheDocument();
  });

  it('shows error state when no token is present', async () => {
    render(<ProfileDrawer open={true} onClose={jest.fn()} />);
    await waitFor(() => {
      expect(screen.getByText('User is not logged in')).toBeInTheDocument();
    });
    expect(screen.queryByRole('progressbar')).not.toBeInTheDocument();
  });

  it('shows error state when token is invalid', async () => {
    localStorage.setItem('MERNEcommerceToken', 'invalid-token');
    jwtDecode.mockImplementation(() => {
      throw new Error('Invalid token');
    });

    render(<ProfileDrawer open={true} onClose={jest.fn()} />);
    await waitFor(() => {
      expect(screen.getByText('Invalid token')).toBeInTheDocument();
    });
    expect(screen.queryByRole('progressbar')).not.toBeInTheDocument();
  });

  it('displays profile data when token is valid', async () => {
    localStorage.setItem('MERNEcommerceToken', 'valid-token');
    jwtDecode.mockReturnValue({
      user: { name: 'John Doe', email: 'john@example.com', image: 'https://example.com/avatar.jpg' },
    });

    render(<ProfileDrawer open={true} onClose={jest.fn()} />);
    await waitFor(() => {
      expect(screen.getByText('John Doe')).toBeInTheDocument();
      expect(screen.getByText('john@example.com')).toBeInTheDocument();
      const avatar = screen.getByRole('img');
      expect(avatar).toHaveAttribute('src', 'https://example.com/avatar.jpg');
    });
    expect(screen.queryByRole('progressbar')).not.toBeInTheDocument();
  });

  it('falls back to default values when profile data is missing', async () => {
    localStorage.setItem('MERNEcommerceToken', 'valid-token');
    jwtDecode.mockReturnValue({ user: {} });

    render(<ProfileDrawer open={true} onClose={jest.fn()} />);
    await waitFor(() => {
      expect(screen.getByText('No Name')).toBeInTheDocument();
      expect(screen.getByText('No Email')).toBeInTheDocument();
      const avatar = screen.getByRole('img');
      expect(avatar).toHaveAttribute('src', '');
    });
    expect(screen.queryByRole('progressbar')).not.toBeInTheDocument();
  });

  it('calls onClose when close button is clicked', async () => {
    const mockOnClose = jest.fn();
    render(<ProfileDrawer open={true} onClose={mockOnClose} />);
    const closeButton = screen.getByLabelText(/close/i);
    await userEvent.click(closeButton);
    expect(mockOnClose).toHaveBeenCalledTimes(1);
  });
});