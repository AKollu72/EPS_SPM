import { render, screen } from '@testing-library/react';
import Footer from '../components/Footer';
import '@testing-library/jest-dom';

describe('Footer Component', () => {
  it('renders the footer correctly', () => {
    render(<Footer />);

    // Check if the About Us section is rendered
    expect(screen.getByText(/About Us/i)).toBeInTheDocument();
    expect(screen.getByText(/Explore our platform/i)).toBeInTheDocument();

    // Check if the Contact Us section is rendered
    expect(screen.getByText(/Contact Us/i)).toBeInTheDocument();
    expect(screen.getByText(/Project Maintainer:/i)).toBeInTheDocument();
    expect(screen.getByText(/John Doe/i)).toBeInTheDocument();
    expect(screen.getByText(/Email:/i)).toBeInTheDocument();
    expect(screen.getByText(/abc@gmail.com/i)).toBeInTheDocument();
    expect(screen.getByText(/Phone:/i)).toBeInTheDocument();
    expect(screen.getByText(/Address:/i)).toBeInTheDocument();

    // Check if the footer has the correct copyright text
    expect(screen.getByText(/©/i)).toBeInTheDocument();
  });

  it('renders correct links', () => {
    render(<Footer />);

    // Check if the links are rendered with correct hrefs
    const githubLink = screen.getByRole('link', { name: /John Doe/i });
    expect(githubLink).toHaveAttribute('href', 'https://github.com/hoangsonww');

    const emailLink = screen.getByRole('link', { name: /abc@gmail.com/i });
    expect(emailLink).toHaveAttribute('href', 'mailto:abc@gmail.com');
  });
});