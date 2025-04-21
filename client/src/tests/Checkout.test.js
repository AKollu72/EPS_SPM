import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import CheckoutForm from '../components/CheckoutForm';

const mockOnSubmit = jest.fn(() => Promise.resolve());

describe('CheckoutForm Component', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders correctly and matches snapshot', () => {
    const { asFragment } = render(<CheckoutForm onSubmit={mockOnSubmit} />);
    expect(asFragment()).toMatchSnapshot();
  });

  it('renders all required fields', () => {
    render(<CheckoutForm onSubmit={mockOnSubmit} />);

    // Assert that all the required fields are in the document
    expect(screen.getByLabelText(/Full Name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Email Address/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Shipping Address/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Card Number/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Name on Card/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Expiry Date/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/CVC/i)).toBeInTheDocument();
  });

  it('updates input values correctly', () => {
    render(<CheckoutForm onSubmit={mockOnSubmit} />);

    // Simulate input change events and check if values update correctly
    fireEvent.change(screen.getByLabelText(/Full Name/i), { target: { value: 'John Doe' } });
    expect(screen.getByLabelText(/Full Name/i).value).toBe('John Doe');

    fireEvent.change(screen.getByLabelText(/Email Address/i), { target: { value: 'john@example.com' } });
    expect(screen.getByLabelText(/Email Address/i).value).toBe('john@example.com');

    fireEvent.change(screen.getByLabelText(/Card Number/i), { target: { value: '4242424242424242' } });
    expect(screen.getByLabelText(/Card Number/i).value).toBe('4242424242424242');

    fireEvent.change(screen.getByLabelText(/CVC/i), { target: { value: '123' } });
    expect(screen.getByLabelText(/CVC/i).value).toBe('123');
  });

  it('handles successful form submission', async () => {
    render(<CheckoutForm onSubmit={mockOnSubmit} />);

    // Simulate user inputs
    fireEvent.change(screen.getByLabelText(/Full Name/i), { target: { value: 'John Doe' } });
    fireEvent.change(screen.getByLabelText(/Email Address/i), { target: { value: 'john@example.com' } });
    fireEvent.change(screen.getByLabelText(/Shipping Address/i), { target: { value: '123 Street' } });
    fireEvent.change(screen.getByLabelText(/Card Number/i), { target: { value: '4242424242424242' } });
    fireEvent.change(screen.getByLabelText(/Name on Card/i), { target: { value: 'John Doe' } });
    fireEvent.change(screen.getByLabelText(/Expiry Date/i), { target: { value: '12/25' } });
    fireEvent.change(screen.getByLabelText(/CVC/i), { target: { value: '123' } });

    // Submit the form
    fireEvent.click(screen.getByRole('button', { name: /Place Order/i }));

    // Wait for the mock submission to be called
    await waitFor(() => expect(mockOnSubmit).toHaveBeenCalledTimes(1));
  });

  it('displays loading spinner during submission', async () => {
    render(<CheckoutForm onSubmit={mockOnSubmit} />);

    // Trigger the form submission
    fireEvent.click(screen.getByRole('button', { name: /Place Order/i }));

    // Check if loading spinner appears
    expect(screen.getByRole('progressbar')).toBeInTheDocument();

    // Wait for submission to be completed
    await waitFor(() => expect(mockOnSubmit).toHaveBeenCalled());
  });

  it('handles API failure and shows error message', async () => {
    // Simulate API failure scenario
    const mockOnSubmitError = jest.fn(() => Promise.reject({ response: { data: { error: 'Submission failed' } } }));
    render(<CheckoutForm onSubmit={mockOnSubmitError} />);

    // Trigger the form submission
    fireEvent.click(screen.getByRole('button', { name: /Place Order/i }));

    // Wait for error message to be displayed
    await waitFor(() => expect(screen.getByText(/Submission failed/i)).toBeInTheDocument());
  });
});
