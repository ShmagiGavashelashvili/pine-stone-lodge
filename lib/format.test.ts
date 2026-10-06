import { describe, expect, it } from "vitest";
import { pluralize } from "./format";

describe("pluralize", () => {
  it.each([
    [0, "0 nights"],
    [1, "1 night"],
    [2, "2 nights"],
  ])("pluralize(%i) is %s", (count, expected) => {
    expect(pluralize(count, "night")).toBe(expected);
  });
});
