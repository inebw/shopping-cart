import { describe, it} from "vitest";
import { screen, render } from "@testing-library/react";
import App from "../src/App";

describe("testing vitest", () => {
    it("testing it setup", () => {
        render(<App/>)
        screen.debug();
    })
})