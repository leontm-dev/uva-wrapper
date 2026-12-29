import { describe, expect, test } from "bun:test";
import { UnofficialValorantAPI } from "../../../src";

describe("v1_LeaderboardCategory.get", () => {
  const v1 = new UnofficialValorantAPI(process.env.KEY || "").Leaderboard.v1;

  test("throws an error for empty inputs", async () => {
    await expect(v1.get("")).rejects.toThrow();
  });

  test("responds with proper data", async () => {
    const result = await v1.get("eu");

    expect(result.status).toBeNumber();
    expect(result.data).toBeDefined();
    expect(result.data).toBeArray();
  });
});
