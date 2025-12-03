import { describe, it, expect} from "vitest";
import {
  render,
  screen,
  waitForElementToBeRemoved,
} from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router";
import userEvent from "@testing-library/user-event";
import routes from "../src/routes";
import mockFetch from "./mockFetch";

describe("shopping page testing", () => {
  mockFetch();
  it("page fetches correct number of products", async () => {
    const router = createMemoryRouter(routes, { initialEntries: ["/shop"] });
    render(<RouterProvider router={router}></RouterProvider>);
    const products = await screen.findAllByTestId("prod-card");
    expect(products.length).toBe(3);
  });

  it("page shows loading while data is being fetched", async () => {
    const router = createMemoryRouter(routes, { initialEntries: ["/shop"] });
    render(<RouterProvider router={router}></RouterProvider>);
    const loading = screen.getByText("Loading...");
    expect(loading).toBeInTheDocument();
    await waitForElementToBeRemoved(() => screen.getByText("Loading..."));
  });
});

describe("error handling when server down", () => {
  it("error element is displayed when error is thrown", async () => {
    window.fetch.mockImplementationOnce(() => {
      return Promise.reject({ message: "API is down" });
    });
    const router = createMemoryRouter(routes, { initialEntries: ["/shop"] });
    render(<RouterProvider router={router}></RouterProvider>);
    const error = await screen.findByText("API is down");
    expect(error).toBeInTheDocument();
  });
});

describe("clicking on product", () => {
  mockFetch();
  it("clicking on product takes to correct product", async () => {
    const user = userEvent.setup();
    const router = createMemoryRouter(routes, { initialEntries: ["/shop"] });
    render(<RouterProvider router={router}></RouterProvider>);
    const prod = await screen.findByText(
      "Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops"
    );
    window.fetch.mockImplementationOnce(() => {
      const data = {
        id: 1,
        title: "Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops",
        price: 109.95,
        description:
          "Your perfect pack for everyday use and walks in the forest. Stash your laptop (up to 15 inches) in the padded sleeve, your everyday",
        category: "men's clothing",
        image: "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_t.png",
        rating: {
          rate: 3.9,
          count: 120,
        },
      };
      return Promise.resolve({
        json: () => Promise.resolve(data),
        ok: true,
      });
    });
    await user.click(prod);

    const prodDescription = await screen.findByText(/up to 15 inches/);
    expect(prodDescription).toBeInTheDocument();
  });
});

describe("cart testing", () => {
  mockFetch();
  it("clicking on Add to cart removes Add to cart from that product", async () => {
    const user = userEvent.setup();
    const router = createMemoryRouter(routes, { initialEntries: ["/shop"] });
    render(<RouterProvider router={router}></RouterProvider>);

    let addToCartButton = await screen.findAllByRole("button", {
      name: /add to cart/i,
    });
    await user.click(addToCartButton[0]);
    addToCartButton = await screen.findAllByRole("button", {
      name: /add to cart/i,
    });
    expect(addToCartButton.length).toBe(2);
  });

  it("clicking on Add to cart displays + and - button", async () => {
    const user = userEvent.setup();
    const router = createMemoryRouter(routes, { initialEntries: ["/shop"] });
    render(<RouterProvider router={router}></RouterProvider>);

    let addToCartButton = await screen.findAllByRole("button", {
      name: /add to cart/i,
    });
    await user.click(addToCartButton[0]);
    const plusButton = await screen.findByRole("button", { name: "+" });
    const minusButton = await screen.findByRole("button", { name: "-" });
    expect(plusButton).toBeInTheDocument();
    expect(minusButton).toBeInTheDocument();
  });

  it("clicking on + button increaces cart item count", async () => {
    const user = userEvent.setup();
    const router = createMemoryRouter(routes, { initialEntries: ["/shop"] });
    render(<RouterProvider router={router}></RouterProvider>);

    let addToCartButton = await screen.findAllByRole("button", {
      name: /add to cart/i,
    });
    await user.click(addToCartButton[0]);

    const plusButton = await screen.findByRole("button", { name: "+" });
    await user.click(plusButton);
    await user.click(plusButton);
    await user.click(plusButton);
    await user.click(plusButton);

    const fiveTimesCartValue = await screen.findByText("5");

    expect(fiveTimesCartValue.textContent).toEqual("5");
  });

  it("clicking on - button decreaces cart item count", async () => {
    const user = userEvent.setup();
    const router = createMemoryRouter(routes, { initialEntries: ["/shop"] });
    render(<RouterProvider router={router}></RouterProvider>);

    let addToCartButton = await screen.findAllByRole("button", {
      name: /add to cart/i,
    });
    await user.click(addToCartButton[0]);

    const plusButton = await screen.findByRole("button", { name: "+" });
    await user.click(plusButton);
    await user.click(plusButton);
    await user.click(plusButton);
    await user.click(plusButton);

    const minusButton = await screen.findByRole("button", { name: "-" });
    await user.click(minusButton);
    await user.click(minusButton);

    const threeTimesCartValue = await screen.findByText("3");
    expect(threeTimesCartValue.textContent).toEqual("3");
  });
});
