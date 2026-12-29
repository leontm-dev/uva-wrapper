import { describe, expect, test } from "bun:test";
import { UnofficialValorantAPI } from "../../../src";
import { Affinity } from "../../../src/types/affinity.type";

describe("v1_LeaderboardCategory.get", () => {
  const v1 = new UnofficialValorantAPI(process.env.KEY || "").Leaderboard.v1;

  test("responds with proper data", async () => {
    const result = await v1.get(Affinity.Europe);

    expect(result.status).toBeNumber();
    expect(result.data).toBeDefined();
    expect(result.data).toBeArray();
  });
});
