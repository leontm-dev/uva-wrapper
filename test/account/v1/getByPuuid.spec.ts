import { describe, expect, test } from "bun:test";
import { UnofficialValorantAPI } from "../../../src";

describe("v1_AccountCategory.getByPuuid", () => {
  const v1 = new UnofficialValorantAPI(process.env.KEY || "").Account.v1;

  test("returns account data by PUUID", async () => {
    const result = await v1.getByPuuid(
      "5202f4ae-bfbb-5912-a012-d31d20302748",
    );

    expect(result.data).toBeDefined();
    expect(result.status).toBeNumber();
    expect(result.data.account_level).toBeNumber();
    expect(result.data.card).toBeObject();
    expect(result.data.card.id).toBeString();
    expect(result.data.card.large).toBeString();
    expect(result.data.card.small).toBeString();
    expect(result.data.card.wide).toBeString();
    expect(result.data.name).toBe("LeonTM");
    expect(result.data.region).toBeString();
    expect(result.data.puuid).toBe("5202f4ae-bfbb-5912-a012-d31d20302748");
    expect(result.data.tag).toBe("EUWTM");
    expect(result.data.last_update).toBeString();
    expect(result.data.last_update_raw).toBeNumber();
  });

  test("throws an error for an empty PUUID", async () => {
    await expect(v1.getByPuuid("")).rejects.toThrow();
  });
});
