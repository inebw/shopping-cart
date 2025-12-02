import { describe, it, expect } from "vitest";
import { screen, render } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router";
import userEvent from "@testing-library/user-event";
import routes from "../src/routes";

describe("homepage testing", () => {
  it("testing navigation to shopping page", async () => {
    const user = userEvent.setup();
    const router = createMemoryRouter(routes);
    render(<RouterProvider router={router}></RouterProvider>);

    const shopButton = screen.getByText(/start shopping/i)
    await user.click(shopButton);

    const shopPage = screen.getByText(/loading/i);
    expect(shopPage).toBeInTheDocument();
  });
});
