import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import SearchResults from '../components/SearchResults';

describe('SearchResults Component', () => {
  const dummyProducts = [
    {
      _id: '1',
      name: 'Product One',
      description: 'First product description goes here.',
      price: 100,
      image: 'image1.jpg'
    },
    {
      _id: '2',
      name: 'Product Two',
      description: 'Second product description goes here.',
      price: 200,
      image: 'image2.jpg'
    }
  ];

  const mockOnResultClick = jest.fn();
  const mockSetSearchResults = jest.fn();

  test('renders search results when products exist', () => {
    render(
      <MemoryRouter>
        <SearchResults
          results={dummyProducts}
          onResultClick={mockOnResultClick}
          setSearchResults={mockSetSearchResults}
        />
      </MemoryRouter>
    );

    // Check if product names are displayed
    expect(screen.getByText(/Product One/i)).toBeInTheDocument();
    expect(screen.getByText(/Product Two/i)).toBeInTheDocument();
  });

  test('renders "No results found" when no products', () => {
    render(
      <MemoryRouter>
        <SearchResults
          results={[]} // Empty list
          onResultClick={mockOnResultClick}
          setSearchResults={mockSetSearchResults}
        />
      </MemoryRouter>
    );

    // Check if "No results found." text appears
    expect(screen.getByText(/No results found/i)).toBeInTheDocument();
  });
});
