import { describe, expect, test } from "bun:test";
import { UnofficialValorantAPI } from "../../../src";
import { Affinity } from "../../../src/types/affinity.type";
import { Platform } from "../../../src/types/platform.type";

describe("v3_LeaderboardCategory.get", () => {
  const v3 = new UnofficialValorantAPI(process.env.KEY || "").Leaderboard.v3;

  test("responds with proper data", async () => {
    const result = await v3.get(Affinity.Europe, Platform.PC);

    expect(result.data).toBeDefined();
    expect(result.status).toBeNumber();
    expect(result.results).toBeObject();
    expect(result.results.after).toBeNumber();
    expect(result.results.before).toBeNumber();
    expect(result.results.returned).toBeNumber();
    expect(result.results.total).toBeNumber();
    expect(result.data.players).toBeArray();
    expect(result.data.thresholds).toBeArray();
    expect(result.data.updated_at).toBeString();
  });
});
