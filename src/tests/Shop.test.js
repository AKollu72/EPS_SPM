import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import Shop from "../pages/Shop"; // Adjust the path if necessary
import { MemoryRouter } from "react-router-dom";
import { act } from "react-dom/test-utils";

// Mock ProductCard component to avoid unnecessary complexity in unit tests
jest.mock("../components/ProductCard", () => ({ product }) => (
  <div data-testid="product-card">{product.name}</div>
));

const mockProducts = [
  { _id: "1", name: "Laptop 1", category: "laptops/computers" },
  { _id: "2", name: "Mobile 1", category: "mobile" },
  { _id: "3", name: "Headphone 1", category: "headphones" },
  { _id: "4", name: "Watch 1", category: "watches" },
  { _id: "5", name: "Camera 1", category: "cameras" },
  { _id: "6", name: "Laptop 2", category: "laptops/computers" },
  { _id: "7", name: "Mobile 2", category: "mobile" },
];

describe("Shop Component", () => {
  test("displays loading spinner when loading is true", () => {
    render(
      <MemoryRouter>
        <Shop products={[]} loading={true} />
      </MemoryRouter>
    );

    expect(screen.getByRole("progressbar")).toBeInTheDocument();
  });

  test("renders products when available", async () => {
    render(
      <MemoryRouter>
        <Shop products={mockProducts} loading={false} />
      </MemoryRouter>
    );

    // Check if the products are displayed
    const productCards = await screen.findAllByTestId("product-card");
    expect(productCards.length).toBeGreaterThan(0);
  });

  test("changes pages correctly", async () => {
    render(
      <MemoryRouter>
        <Shop products={mockProducts} loading={false} />
      </MemoryRouter>
    );

    const nextPageButton = screen.getByRole("button", { name: /next page/i });
    act(() => {
      fireEvent.click(nextPageButton);
    });

    await waitFor(() => {
      expect(screen.getByText("Mobile 2")).toBeInTheDocument();
    });
  });
});
