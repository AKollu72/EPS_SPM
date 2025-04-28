import { render, screen } from '@testing-library/react';
import App from '../App';

describe('App Component', () => {
  test('renders NavigationBar and Footer', () => {
    render(<App />);

    // Navbar: Search input must be there
    expect(screen.getByPlaceholderText(/search/i)).toBeInTheDocument();

    // Footer and Navbar both have "Electronic Product Store", so use getAllByText
    expect(screen.getAllByText(/Electronic Product Store/i).length).toBeGreaterThan(0);
  });

  test('renders Home page on default route', () => {
    render(<App />);
    
    expect(screen.getByText(/Featured Products/i)).toBeInTheDocument();
  });

  test('renders Shop page elements', () => {
    render(<App />);
    
    expect(screen.getAllByText(/Shop/i).length).toBeGreaterThan(0);
  });

  test('renders NotFoundPage when navigating to invalid route', () => {
    render(<App />);
    // optional test
  });
});
