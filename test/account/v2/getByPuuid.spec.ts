import { describe, expect, test } from "bun:test";
import { UnofficialValorantAPI } from "../../../src";

describe("v2_AccountCategory.getByPuuid", () => {
  const v2 = new UnofficialValorantAPI(process.env.KEY || "").Account.v2;

  test("requests account data by PUUID", async () => {
    const result = await v2.getByPuuid("5202f4ae-bfbb-5912-a012-d31d20302748");

    expect(result.data).toBeDefined();
    expect(result.status).toBeNumber();
    expect(result.data.account_level).toBeNumber();
    expect(result.data.card).toBeString();
    expect(result.data.name).toBe("LeonTM");
    expect(result.data.platforms).toBeArray();
    expect(result.data.region).toBeString();
    expect(result.data.puuid).toBe("5202f4ae-bfbb-5912-a012-d31d20302748");
    expect(result.data.tag).toBe("EUWTM");
    expect(result.data.title).toBeString();
    expect(result.data.updated_at).toBeString();
  });

  test("throws an error for an empty PUUID", async () => {
    await expect(v2.getByPuuid("")).rejects.toThrow();
  });
});
