import { describe, expect, test } from "bun:test";
import { UnofficialValorantAPI } from "../../../src";
import { Affinity } from "../../../src/types/affinity.type";
import { Platform } from "../../../src/types/platform.type";

describe("v1_AccoladesCategory", () => {
  const v1 = new UnofficialValorantAPI(process.env.KEY || "").Accolades.v1;

  test("throws an error on empty inputs", async () => {
    await expect(
      v1.getByPuuid(Affinity.Europe, Platform.PC, ""),
    ).rejects.toThrow();
  });

  test("responds with proper data", async () => {
    const result = await v1.getByPuuid(
      Affinity.Europe,
      Platform.PC,
      "5202f4ae-bfbb-5912-a012-d31d20302748",
    );

    expect(result.data).toBeDefined();
    expect(result.status).toBeNumber();
    expect(result.data.account).toBeObject();
    expect(result.data.account.name).toBeString();
    expect(result.data.account.puuid).toBeString();
    expect(result.data.account.tag).toBeString();
    expect(result.data.matches).toBeArray();
    expect(result.data.summary).toBeDefined();
    if (result.data.summary) {
      expect(result.data.summary.all_time).toBeArray();
      expect(result.data.summary.seasons).toBeArray();
    }
  });
});
