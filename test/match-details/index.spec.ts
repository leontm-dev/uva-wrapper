import { describe, expect, test } from "bun:test";
import { UnofficialValorantAPI } from "../../src";
import { MatchDetailsCategory } from "../../src/match-details";

describe("MatchDetailsCategory", () => {
  const category = new UnofficialValorantAPI(process.env.KEY || "").Match_Details;

  test("is present", () => {
    expect(category).toBeInstanceOf(MatchDetailsCategory);
  });

  test("has v2 property", () => {
    expect(category.v2).toBeDefined();
  });

  test("has v4 property", () => {
    expect(category.v4).toBeDefined();
  });
});
