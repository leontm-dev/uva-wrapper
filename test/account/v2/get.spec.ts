import { describe, expect, test } from "bun:test";
import { UnofficialValorantAPI } from "../../../src";

describe("v2_AccountCategory.get", () => {
  const v2 = new UnofficialValorantAPI(process.env.KEY || "").Account.v2;

  test("requests account data", async () => {
    const result = await v2.get("LeonTM", "EUWTM", true);

    expect(result.data).toBeDefined();
    expect(result.status).toBeNumber();
    expect(result.data.account_level).toBeNumber();
    expect(result.data.card).toBeString();
    expect(result.data.name).toBe("LeonTM");
    expect(result.data.platforms).toBeArray();
    expect(result.data.puuid).toBeString();
    expect(result.data.region).toBeString();
    expect(result.data.tag).toBe("EUWTM");
    expect(result.data.title).toBeString();
    expect(result.data.updated_at).toBeString();
  });

  test("throws error on mis-input", async () => {
    await expect(v2.get("", "")).rejects.toThrow();
  });
});
