import { greet } from "./hello";

describe("greet", () => {
  it("returns a greeting for the given name", () => {
    expect(greet("World")).toBe("Hello, World!");
  });

  it("returns a greeting for an empty string", () => {
    expect(greet("")).toBe("Hello, !");
  });
});
