import { describe, expect, test } from "bun:test";
import { UnofficialValorantAPI } from "../../../src";
import { Affinity } from "../../../src/types/affinity.type";

describe("v2_MMRCategory.getByPuuid", () => {
  const v2 = new UnofficialValorantAPI(process.env.KEY || "").MMR.v2;

  test("throws an error for empty inputs", async () => {
    await expect(v2.getByPuuid(Affinity.Europe, "")).rejects.toThrow();
  });

  test("responds with proper data", async () => {
    const result = await v2.getByPuuid(
      Affinity.Europe,
      "5202f4ae-bfbb-5912-a012-d31d20302748",
    );

    expect(result.data).toBeDefined();
    expect(result.status).toBeNumber();
    expect(result.data.by_season).toBeDefined();
    expect(result.data.current_data).toBeObject();
    expect(result.data.current_data.currenttier).toBeNumber();
    expect(result.data.current_data.currenttierpatched).toBeString();
    expect(result.data.current_data.elo).toBeNumber();
    expect(result.data.current_data.games_needed_for_rating).toBeNumber();
    expect(result.data.current_data.images).toBeObject();
    expect(result.data.current_data.images.large).toBeString();
    expect(result.data.current_data.images.small).toBeString();
    expect(result.data.current_data.images.triangle_down).toBeString();
    expect(result.data.current_data.images.triangle_up).toBeString();
    expect(result.data.current_data.mmr_change_to_last_game).toBeNumber();
    expect(result.data.current_data.old).toBeBoolean();
    expect(result.data.current_data.ranking_in_tier).toBeNumber();
    expect(result.data.highest_rank).toBeObject();
    expect(result.data.highest_rank.old).toBeBoolean();
    expect(result.data.highest_rank.patched_tier).toBeString();
    expect(result.data.highest_rank.season).toBeString();
    expect(result.data.highest_rank.tier).toBeNumber();
    expect(result.data.name).toBeString();
    expect(result.data.puuid).toBeString();
    expect(result.data.tag).toBeString();
  });
});
