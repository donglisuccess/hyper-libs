import { describe, it, expect } from "vitest";

import UI from "../src";

describe("@htper/ui", () => {
  it("should export install function", () => {
    expect(typeof UI.install).toBe("function");
  });
});
