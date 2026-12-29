import { describe, expect, test } from "bun:test";
import { UnofficialValorantAPI } from "../../../src";

describe("v2_LeaderboardCategory.get", () => {
  const v2 = new UnofficialValorantAPI(process.env.KEY || "").Leaderboard.v2;

  test("throws an error for empty inputs", async () => {
    await expect(v2.get("")).rejects.toThrow();
  });

  test("responds with proper data", async () => {
    const result = await v2.get("eu");

    expect(result.data).toBeDefined();
    expect(result.status).toBeNumber();
    expect(result.data.immortal_1_threshold).toBeNumber();
    expect(result.data.immortal_2_threshold).toBeNumber();
    expect(result.data.immortal_3_threshold).toBeNumber();
    expect(result.data.last_update).toBeNumber();
    expect(result.data.next_update).toBeNumber();
    expect(result.data.players).toBeArray();
    expect(result.data.radiant_threshold).toBeNumber();
    expect(result.data.total_players).toBeNumber();
  });
});
