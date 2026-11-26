import { describe, it, expect } from "vitest";
import calculateTotal from "./calculateTotal";

describe("calculateTotal", () => {
  it("adds two numbers correctly", () => {
    expect(calculateTotal(10, 20)).toBe(30);
  });

  it("returns zero when both values are zero", () => {
    expect(calculateTotal(0, 0)).toBe(0);
  });
});