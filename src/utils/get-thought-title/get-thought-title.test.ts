import { describe, expect, it } from "vitest";

import { getThoughtTitle } from "./get-thought-title";

describe("getThoughtTitle", () => {
  it("returns the bold title at the start of a thought", () => {
    expect(
      getThoughtTitle(
        "**Task Completion and Final Polish**\n\nAll five of my recommendations were accepted.",
      ),
    ).toBe("Task Completion and Final Polish");
  });

  it("ignores leading whitespace before the bold title", () => {
    expect(getThoughtTitle("\n  **Searching TMDB**\nDetails")).toBe(
      "Searching TMDB",
    );
  });

  it("returns the first line without markdown when there is no bold title", () => {
    expect(getThoughtTitle("Looking at `discover` _results_\nMore text")).toBe(
      "Looking at discover results",
    );
  });

  it("returns an empty string for an empty thought", () => {
    expect(getThoughtTitle("   ")).toBe("");
  });
});
