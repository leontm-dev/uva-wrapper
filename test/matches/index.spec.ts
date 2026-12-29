import { describe, expect, test } from "bun:test";
import { UnofficialValorantAPI } from "../../src";
import { MatchesCategory } from "../../src/matches";

describe("MatchesCategory", () => {
  const category = new UnofficialValorantAPI(process.env.KEY || "").Matches;

  test("is present", () => {
    expect(category).toBeInstanceOf(MatchesCategory);
  });

  test("has v3 property", () => {
    expect(category.v3).toBeDefined();
  });

  test("has v4 property", () => {
    expect(category.v4).toBeDefined();
  });
});
