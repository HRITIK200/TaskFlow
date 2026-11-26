import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import Welcome from "./Welcome";

describe("Welcome component", () => {
  it("displays the user's name", () => {
    render(<Welcome name="Hritik" />);

    expect(
      screen.getByText("Welcome, Hritik!")
    ).toBeInTheDocument();
  });

  it("displays the description", () => {
    render(<Welcome name="Hritik" />);

    expect(
      screen.getByText("Manage your tasks with TaskFlow.")
    ).toBeInTheDocument();
  });
});