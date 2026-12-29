import { describe, expect, test } from "bun:test";
import { UnofficialValorantAPI } from "../../../src";
import { v3_LeaderboardCategory } from "../../../src/leaderboard/v3";

describe("v3_LeaderboardCategory", () => {
  const v3 = new UnofficialValorantAPI(process.env.KEY || "").Leaderboard.v3;

  test("is defined", () => {
    expect(v3).toBeInstanceOf(v3_LeaderboardCategory);
  });

  test("has get function", () => {
    expect(v3.get).toBeDefined();
  });
});
