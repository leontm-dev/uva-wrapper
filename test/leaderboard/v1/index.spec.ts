import { describe, expect, test } from "bun:test";
import { UnofficialValorantAPI } from "../../../src";
import { v1_LeaderboardCategory } from "../../../src/leaderboard/v1";

describe("v1_LeaderboardCategory", () => {
  const v1 = new UnofficialValorantAPI(process.env.KEY || "").Leaderboard.v1;

  test("is defined", () => {
    expect(v1).toBeInstanceOf(v1_LeaderboardCategory);
  });

  test("has get function", () => {
    expect(v1.get).toBeDefined();
  });
});
