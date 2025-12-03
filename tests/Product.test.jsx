import { describe, it, expect, vi } from "vitest";
import { MemoryRouter, createMemoryRouter, RouterProvider } from "react-router";
import routes from "../src/routes";
import { render, screen, waitForElementToBeRemoved } from "@testing-library/react";

describe("placeholder", () => {
    it("placeholder test", async () => {
        const router = createMemoryRouter(routes, {initialEntries:['/cart']})
        render(<RouterProvider router={router}></RouterProvider>)
        const button = screen.getAllByRole('button')
    })
})