import React from 'react';
import { render, screen } from '@testing-library/react';
import Footer from '../components/Footer';

describe('Footer Component', () => {
  test('renders About Us section with correct text', () => {
    render(<Footer />);
    const aboutText = screen.getByText(/Explore our platform for the best deals/i);
    expect(aboutText).toBeInTheDocument();
  });

  test('renders Contact Us section with correct text', () => {
    render(<Footer />);
    const contactText = screen.getByText(/Contact Us/i);
    expect(contactText).toBeInTheDocument();
    const projectMaintainer = screen.getByText(/John Doe/i);
    expect(projectMaintainer).toBeInTheDocument();
    const emailLink = screen.getByRole('link', { name: /abc@gmail.com/i });
    expect(emailLink).toHaveAttribute('href', 'mailto:abc@gmail.com');
    const phoneNumber = screen.getByText(/\+1 \(123\) 456-7890/i);
    expect(phoneNumber).toBeInTheDocument();
    const address = screen.getByText(/123 Product St, Suite 500, Fort Wayne, IN 46815/i);
    expect(address).toBeInTheDocument();
  });

  test('renders the correct year in the footer', () => {
    render(<Footer />);
    const currentYear = new Date().getFullYear();
    const copyrightText = screen.getByText(`© ${currentYear} Electronic Product Store. All rights reserved.`);
    expect(copyrightText).toBeInTheDocument();
  });

  test('renders the GitHub link with correct URL', () => {
    render(<Footer />);
    const githubLink = screen.getByRole('link', { name: /John Doe/i });
    expect(githubLink).toHaveAttribute('href', 'https://github.com/hoangsonww');
  });

  test('matches snapshot', () => {
    const { asFragment } = render(<Footer />);
    expect(asFragment()).toMatchSnapshot();
  });
});
