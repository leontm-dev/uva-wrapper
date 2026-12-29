import { describe, expect, test } from "bun:test";
import { UnofficialValorantAPI } from "../../src";

describe("StoreCategory.getOffers", () => {
  const store = new UnofficialValorantAPI(process.env.KEY || "").Store;

  test("responds with proper data", async () => {
    const result = await store.getOffers("v1");

    expect(result.data).toBeDefined();
    expect(result.status).toBeNumber();
    expect(result.data.Offers).toBeArray();
    expect(result.data.UpgradeCurrencyOffers).toBeArray();
  });
});
