import { describe, expect, test } from "bun:test";
import { UnofficialValorantAPI } from "../../../src";
import { Affinity } from "../../../src/types/affinity.type";

describe("v1_MMRCategory.getByPuuid", () => {
  const v1 = new UnofficialValorantAPI(process.env.KEY || "").MMR.v1;

  test("throws an error for empty inputs", async () => {
    await expect(v1.getByPuuid(Affinity.Europe, "")).rejects.toThrow();
  });

  test("responds with proper data", async () => {
    const result = await v1.getByPuuid(
      Affinity.Europe,
      "5202f4ae-bfbb-5912-a012-d31d20302748",
    );

    expect(result.data).toBeDefined();
    expect(result.status).toBeNumber();
    expect(result.data.currenttier).toBeNumber();
    expect(result.data.currenttierpatched).toBeString();
    expect(result.data.elo).toBeNumber();
    expect(result.data.images).toBeObject();
    expect(result.data.images.large).toBeString();
    expect(result.data.images.small).toBeString();
    expect(result.data.images.triangle_down).toBeString();
    expect(result.data.images.triangle_up).toBeString();
    expect(result.data.mmr_change_to_last_game).toBeNumber();
    expect(result.data.name).toBeString();
    expect(result.data.old).toBeBoolean();
    expect(result.data.ranking_in_tier).toBeNumber();
    expect(result.data.tag).toBeString();
  });
});
