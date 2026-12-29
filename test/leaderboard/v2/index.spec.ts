import { describe, expect, test } from "bun:test";
import { UnofficialValorantAPI } from "../../../src";
import { v2_LeaderboardCategory } from "../../../src/leaderboard/v2";

describe("v2_LeaderboardCategory", () => {
  const v2 = new UnofficialValorantAPI(process.env.KEY || "").Leaderboard.v2;

  test("is defined", () => {
    expect(v2).toBeInstanceOf(v2_LeaderboardCategory);
  });

  test("has get function", () => {
    expect(v2.get).toBeDefined();
  });
});
