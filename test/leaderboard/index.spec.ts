import { describe, expect, test } from "bun:test";
import { UnofficialValorantAPI } from "../../src";
import { LeaderboardCategory } from "../../src/leaderboard";

describe("LeaderboardCategory", () => {
  const category = new UnofficialValorantAPI(process.env.KEY || "").Leaderboard;

  test("is present", () => {
    expect(category).toBeInstanceOf(LeaderboardCategory);
  });

  test("has v1 property", () => {
    expect(category.v1).toBeDefined();
  });

  test("has v2 property", () => {
    expect(category.v2).toBeDefined();
  });

  test("has v3 property", () => {
    expect(category.v3).toBeDefined();
  });
});
