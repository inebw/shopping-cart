import { describe, it, expect, vi } from "vitest";
import { screen, render } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router";
import userEvent from "@testing-library/user-event";
import routes from "../src/routes";

describe("App component test", () => {
  it("Homepage is displayed", () => {
    const router = createMemoryRouter(routes);
    render(<RouterProvider router={router}></RouterProvider>);
    const homePage = screen.getByText(/welcome/i);
    expect(homePage.textContent).toBe("Welcome to GetStuff.com!");
  });

  it("navigation to shopping page", async () => {
    const user = userEvent.setup();
    const router = createMemoryRouter(routes);
    render(<RouterProvider router={router}></RouterProvider>);
    const shopLink = screen.getByTitle(/Browse All Products/);

    await user.click(shopLink);

    const shopPage = screen.getByText(/loading/i);
    expect(shopPage).toBeInTheDocument();
  });

    it("navigation to cart page", async () => {
    const user = userEvent.setup();
    const router = createMemoryRouter(routes);
    render(<RouterProvider router={router}></RouterProvider>);
    const cartLink = screen.getByTitle(/Items in Cart/);

    await user.click(cartLink);

    const cartPage = await screen.findByText(/loading/i);
    expect(cartPage).toBeInTheDocument();
  });
});
