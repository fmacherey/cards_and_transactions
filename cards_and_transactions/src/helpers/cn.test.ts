import { cn } from "./cn";

describe("cn", () => {
  test("joins valid class names with spaces", () => {
    expect(cn("btn", "btn-primary", "active")).toBe("btn btn-primary active");
  });

  test("filters out undefined, null, and false values", () => {
    expect(cn("card", undefined, null, false, "highlight")).toBe(
      "card highlight",
    );
  });

  test("returns an empty string when all values are falsy", () => {
    expect(cn(undefined, null, false)).toBe("");
  });

  test("preserves class order", () => {
    expect(cn("first", "second", "third")).toBe("first second third");
  });
});
