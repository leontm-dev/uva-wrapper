import { describe, expect, test } from "bun:test";
import { UnofficialValorantAPI } from "../../src";
import { PremierLeaderboardCategory } from "../../src/premier-leaderboard";

describe("PremierLeaderboardCategory", () => {
  const category = new UnofficialValorantAPI(process.env.KEY || "").Premier_Leaderboard;

  test("is present", () => {
    expect(category).toBeInstanceOf(PremierLeaderboardCategory);
  });

  test("has v1 property", () => {
    expect(category.v1).toBeDefined();
  });
});
