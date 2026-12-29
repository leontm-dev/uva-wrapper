import { describe, expect, test } from "bun:test";
import { UnofficialValorantAPI } from "../../../src";

describe("v1_PremierHistoryCategory.getByName", () => {
  const v1 = new UnofficialValorantAPI(process.env.KEY || "").Premier_History
    .v1;

  test("throws an error for empty inputs", async () => {
    await expect(v1.getByName("", "")).rejects.toThrow();
  });

  test("responds with proper data", async () => {
    const result = await v1.getByName("GT Flux", "GTF");

    expect(result.data).toBeDefined();
    expect(result.status).toBeNumber();
    expect(result.data.league_matches).toBeArray();
    expect(result.data.tournament_matches).toBeArray();
  });
});
