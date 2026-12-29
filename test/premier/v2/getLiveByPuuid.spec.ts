import { describe, expect, test } from "bun:test";
import { UnofficialValorantAPI } from "../../../src";
import { Affinity } from "../../../src/types/affinity.type";

describe("v2_PremierCategory.getLiveByPuuid", () => {
  const v2 = new UnofficialValorantAPI(process.env.KEY || "").Premier.v2;

  test("throws error on empty inputs", async () => {
    await expect(v2.getByPuuid(Affinity.Europe, "")).rejects.toThrow();
  });

  test("responds with proper data", async () => {
    const result = await v2.getByPuuid(
      Affinity.Europe,
      "5202f4ae-bfbb-5912-a012-d31d20302748",
    );

    expect(result.data).toBeDefined();
    expect(result.status).toBeNumber();
    expect(result.data.created_at).toBeString();
    expect(result.data.current_season).toBeObject();
    expect(result.data.current_season.crest).toBeString();
    expect(result.data.current_season.enrolled).toBeBoolean();
    expect(result.data.current_season.has_earned_prestige).toBeBoolean();
    expect(
      result.data.current_season.has_earned_promotion_for_next_season,
    ).toBeBoolean();
    expect(result.data.current_season.id).toBeString();
    expect(result.data.current_season.name).toBeDefined();
    if (result.data.current_season.name) {
      expect(result.data.current_season.name).toBeString();
    }
    expect(result.data.current_season.placement).toBeObject();
    expect(result.data.current_season.placement.conference).toBeString();
    expect(result.data.current_season.placement.division).toBeNumber();
    expect(result.data.current_season.placement.is_provisional).toBeBoolean();
    expect(result.data.current_season.placement.points).toBeNumber();
    expect(result.data.current_season.promotion_applied).toBeBoolean();
    expect(result.data.current_season.stats).toBeObject();
    expect(result.data.current_season.stats.losses).toBeNumber();
    expect(result.data.current_season.stats.matches).toBeNumber();
    expect(result.data.current_season.stats.rounds).toBeObject();
    expect(result.data.current_season.stats.rounds.lost).toBeNumber();
    expect(result.data.current_season.stats.rounds.won).toBeNumber();
    expect(result.data.current_season.stats.wins).toBeNumber();
    expect(result.data.customization).toBeObject();
    expect(result.data.customization.icon).toBeString();
    expect(result.data.customization.image).toBeString();
    expect(result.data.customization.primary).toBeString();
    expect(result.data.customization.secondary).toBeString();
    expect(result.data.customization.tertiary).toBeString();
    expect(result.data.id).toBeString();
    expect(result.data.member).toBeArray();
    expect(result.data.name).toBeString();
    expect(result.data.seasons).toBeArray();
    expect(result.data.tag).toBeString();
  });
});
