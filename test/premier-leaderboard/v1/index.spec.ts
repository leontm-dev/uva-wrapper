import { describe, expect, test } from "bun:test";
import { UnofficialValorantAPI } from "../../../src";
import { v1_PremierLeaderboardCategory } from "../../../src/premier-leaderboard/v1";

describe("v1_PremierLeaderboardCategory", () => {
  const v1 = new UnofficialValorantAPI(process.env.KEY || "").Premier_Leaderboard.v1;

  test("is defined", () => {
    expect(v1).toBeInstanceOf(v1_PremierLeaderboardCategory);
  });

  test("has get function", () => {
    expect(v1.get).toBeDefined();
  });
});
