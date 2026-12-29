import { describe, expect, test } from "bun:test";
import { UnofficialValorantAPI } from "../../../src";
import { Affinity } from "../../../src/types/affinity.type";

describe("v2_LeaderboardCategory.get", () => {
  const v2 = new UnofficialValorantAPI(process.env.KEY || "").Leaderboard.v2;

  test("responds with proper data", async () => {
    const result = await v2.get(Affinity.Europe);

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
