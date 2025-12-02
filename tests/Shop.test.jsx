import { describe, it, expect } from "vitest";
import {
  getByText,
  render,
  screen,
  waitForElementToBeRemoved,
} from "@testing-library/react";
import { MemoryRouter, createMemoryRouter, RouterProvider } from "react-router";
import userEvent from "@testing-library/user-event";
import Shop from "../src/components/Shop/Shop";
import routes from "../src/routes";
import { vi } from "vitest";

function mockFetch() {
  window.fetch = vi.fn(() => {
    const data = [
      {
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
      },
      {
        id: 2,
        title: "Mens Casual Premium Slim Fit T-Shirts ",
        price: 22.3,
        description:
          "Slim-fitting style, contrast raglan long sleeve, three-button henley placket, light weight & soft fabric for breathable and comfortable wearing. And Solid stitched shirts with round neck made for durability and a great fit for casual fashion wear and diehard baseball fans. The Henley style round neckline includes a three-button placket.",
        category: "men's clothing",
        image:
          "https://fakestoreapi.com/img/71-3HjGNDUL._AC_SY879._SX._UX._SY._UY_t.png",
        rating: {
          rate: 4.1,
          count: 259,
        },
      },
      {
        id: 3,
        title: "Mens Cotton Jacket",
        price: 55.99,
        description:
          "great outerwear jackets for Spring/Autumn/Winter, suitable for many occasions, such as working, hiking, camping, mountain/rock climbing, cycling, traveling or other outdoors. Good gift choice for you or your family member. A warm hearted love to Father, husband or son in this thanksgiving or Christmas Day.",
        category: "men's clothing",
        image: "https://fakestoreapi.com/img/71li-ujtlUL._AC_UX679_t.png",
        rating: {
          rate: 4.7,
          count: 500,
        },
      },
    ];
    return Promise.resolve({
      json: () => Promise.resolve(data),
      ok: true,
    });
  });
}

describe("shopping page testing", () => {
  mockFetch();
  it("page fetches correct number of products", async () => {
    render(
      <MemoryRouter initialEntries={["/shop"]}>
        <Shop />
      </MemoryRouter>
    );
    const products = await screen.findAllByTestId("prod-card");
    expect(products.length).toBe(3);
  });

  it("page shows loading while data is being fetched", async () => {
    render(
      <MemoryRouter initialEntries={["/shop"]}>
        <Shop />
      </MemoryRouter>
    );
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
    render(<Shop />);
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
