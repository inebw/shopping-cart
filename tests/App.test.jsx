import { describe, it, expect } from "vitest";
import { screen, render } from "@testing-library/react";
import { MemoryRouter, createMemoryRouter, RouterProvider } from "react-router";
import userEvent from "@testing-library/user-event";
import routes from "../src/routes";
import App from "../src/App";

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
    const shopLink = screen.getByRole("link", { name: /browse/i });

    await user.click(shopLink);

    const shopPage = screen.getByText(/shopping page/i);
    expect(shopPage).toBeInTheDocument();
  });

    it("navigation to cart page", async () => {
    const user = userEvent.setup();
    const router = createMemoryRouter(routes);
    render(<RouterProvider router={router}></RouterProvider>);
    const shopLink = screen.getByRole("link", { name: /cart/i });

    await user.click(shopLink);

    const shopPage = screen.getByText(/items in your cart/i);
    expect(shopPage).toBeInTheDocument();
  });
});
