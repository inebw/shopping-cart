import { describe, it, expect, vi } from "vitest";
import { MemoryRouter, createMemoryRouter, RouterProvider } from "react-router";
import routes from "../src/routes";
import {
  render,
  screen,
  waitForElementToBeRemoved,
} from "@testing-library/react";
import mockFetch from "./mockFetch";

describe("cart page testing", () => {
  mockFetch();

  it("page fetches correct number of products", async () => {
    vi.mock("react-router", async () => {
      const actual = await vi.importActual("react-router");
      return {
        ...actual,
        useOutletContext: vi.fn(() => [{ 1: 2, 2: 3, 3: 3 }, {}]),
      };
    });
    const router = createMemoryRouter(routes, { initialEntries: ["/cart"] });
    render(<RouterProvider router={router}></RouterProvider>);
    const products = await screen.findAllByTestId("prod-card");
    expect(products.length).toBe(3);
  });

  it("page shows loading while data is being fetched", async () => {
    const router = createMemoryRouter(routes, { initialEntries: ["/cart"] });
    render(<RouterProvider router={router}></RouterProvider>);
    const loading = screen.getByText("Loading...");
    expect(loading).toBeInTheDocument();
    await waitForElementToBeRemoved(() => screen.getByText("Loading..."));
  });

    it("cart shows correct number of products", async () => {
    mockFetch();
    vi.mock("react-router", async () => {
      const actual = await vi.importActual("react-router");
      return {
        ...actual,
        useOutletContext: vi.fn(() => [{ 1: 2, 2: 3, 3: 2 }, {}]),
      };
    });
    const router = createMemoryRouter(routes, { initialEntries: ["/cart"] });
    render(<RouterProvider router={router}></RouterProvider>);
    const cartCount = await screen.findByText('3')
    expect(cartCount.textContent).toBe('3');
  });
});

describe("error handling when server down", () => {
  it("error element is displayed when error is thrown", async () => {
    window.fetch.mockImplementationOnce(() => {
      return Promise.reject({ message: "API is down" });
    });
    const router = createMemoryRouter(routes, { initialEntries: ["/cart"] });
    render(<RouterProvider router={router}></RouterProvider>);
    const error = await screen.findByText("API is down");
    expect(error).toBeInTheDocument();
  });
});
