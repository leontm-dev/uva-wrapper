import { describe, expect, test } from "bun:test";
import { UnofficialValorantAPI } from "../../../src";

describe("v1_PremierHistoryCategory.getById", () => {
  const v1 = new UnofficialValorantAPI(process.env.KEY || "").Premier_History
    .v1;

  test("throws an error for an empty team ID", async () => {
    await expect(v1.getById("")).rejects.toThrow();
  });

  test("responds with proper data", async () => {
    const result = await v1.getById("aab8b725-db28-4585-9602-c320960e6e5c");

    expect(result.data).toBeDefined();
    expect(result.status).toBeNumber();
    expect(result.data.league_matches).toBeArray();
    expect(result.data.tournament_matches).toBeArray();
  });
});
