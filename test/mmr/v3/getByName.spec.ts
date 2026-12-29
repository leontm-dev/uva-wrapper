import { describe, expect, expectTypeOf, test } from "bun:test";
import { UnofficialValorantAPI } from "../../../src";
import { Affinity } from "../../../src/types/affinity.type";
import { Platform } from "../../../src/types/platform.type";

describe("v3_MMRCategory.getByName", () => {
  const v3 = new UnofficialValorantAPI(process.env.KEY || "").MMR.v3;

  test("throws an error for empty inputs", async () => {
    await expect(
      v3.getByName(Affinity.Europe, Platform.PC, "", ""),
    ).rejects.toThrow();
  });

  test("responds with proper data", async () => {
    const result = await v3.getByName(
      Affinity.Europe,
      Platform.PC,
      "LeonTM",
      "EUWTM",
    );

    expect(result.data).toBeDefined();
    expect(result.status).toBeNumber();
    expect(result.data.account).toBeObject();
    expect(result.data.account.name).toBeString();
    expect(result.data.account.puuid).toBeString();
    expect(result.data.account.tag).toBeString();
    expect(result.data.current).toBeObject();
    expect(result.data.current.elo).toBeNumber();
    expect(result.data.current.games_needed_for_rating).toBeNumber();
    expect(result.data.current.last_change).toBeNumber();
    expect(result.data.current.leaderboard_placement).toBeDefined();
    if (result.data.current.leaderboard_placement) {
      expect(result.data.current.leaderboard_placement.rank).toBeNumber();
      expect(result.data.current.leaderboard_placement.updated_at).toBeString();
    }
    expect(result.data.current.rank_protection_shields).toBeNumber();
    expect(result.data.current.rr).toBeNumber();
    expect(result.data.current.tier).toBeObject();
    expect(result.data.current.tier.name).toBeString();
    expect(result.data.current.tier.id).toBeString();
    expect(result.data.peak).toBeDefined();
    if (result.data.peak) {
      expect(result.data.peak.ranking_schema).toBeString();
      expect(result.data.peak.rr).toBeNumber();
      expect(result.data.peak.season).toBeObject();
      expect(result.data.peak.season.id).toBeString();
      expect(result.data.peak.season.short).toBeString();
      expect(result.data.peak.tier).toBeObject();
      expect(result.data.peak.tier.id).toBeNumber();
      expect(result.data.peak.tier.name).toBeString();
    }
    expect(result.data.seasonal).toBeArray();
  });
});
