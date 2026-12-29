import { describe, test, expect } from "bun:test";
import { UnofficialValorantAPI } from "../../../src";
import { Affinity } from "../../../src/types/affinity.type";
import { Platform } from "../../../src/types/platform.type";

describe("v1_AccoladesCategory.get", () => {
  const v1 = new UnofficialValorantAPI(process.env.KEY || "").Accolades.v1;

  test("throws an error for empty inputs", async () => {
    await expect(
      v1.get(Affinity.Europe, Platform.PC, "", ""),
    ).rejects.toThrow();
  });

  test("responds with proper data", async () => {
    const result = await v1.get(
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
    expect(result.data.matches).toBeArray();
    expect(result.data.summary).toBeDefined();
    if (result.data.summary) {
      expect(result.data.summary.all_time).toBeArray();
      expect(result.data.summary.seasons).toBeArray();
    }
  });
});
