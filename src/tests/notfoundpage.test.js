import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import NotFoundPage from '../pages/NotFoundPage';

describe('NotFoundPage Component', () => {
  test('renders 404 error message and Go to Home button', () => {
    render(
      <MemoryRouter>
        <NotFoundPage />
      </MemoryRouter>
    );

    // Check if "404" text is visible
    expect(screen.getByText(/404/i)).toBeInTheDocument();

    // Check if main message is visible
    expect(screen.getByText(/Oops! The page you're looking for doesn't exist./i)).toBeInTheDocument();

    // Check if "Go to Home" button is visible
    expect(screen.getByRole('button', { name: /Go to Home/i })).toBeInTheDocument();
  });
});
