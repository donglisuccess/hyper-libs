import { describe, it, expect } from "vitest";
import { formatTime } from "../src";

describe("formatTime", () => {
  it("should format timestamp", () => {
    const result = formatTime(1700000000000);
    expect(result).toMatch(/^\d{4}-\d{2}-\d{2}/);
  });
});
