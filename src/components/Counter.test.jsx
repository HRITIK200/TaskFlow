import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect } from "vitest";
import Counter from "./Counter";

describe("Counter component", () => {
  it("increases the count when clicked", async () => {
    const user = userEvent.setup();

    render(<Counter />);

    await user.click(
      screen.getByRole("button", { name: "Increase" })
    );

    expect(screen.getByText("Count: 1")).toBeInTheDocument();
  });
});