import { describe, expect, test } from "bun:test";
import { UnofficialValorantAPI } from "../../src";

describe("StoreCategory.getFeaturedItems", () => {
  const store = new UnofficialValorantAPI(process.env.KEY || "").Store;

  test("responds with proper data", async () => {
    const result = await store.getFeaturedItems("v1");

    expect(result.data).toBeDefined();
    expect(result.status).toBeNumber();
    expect(result.data.FeaturedBundle).toBeObject();
    expect(result.data.FeaturedBundle.Bundle).toBeObject();
    expect(result.data.FeaturedBundle.Bundle.CurrencyID).toBeString();
    expect(result.data.FeaturedBundle.Bundle.DataAssetID).toBeString();
    expect(
      result.data.FeaturedBundle.Bundle.DurationRemainingInSeconds,
    ).toBeNumber();
    expect(result.data.FeaturedBundle.Bundle.ID).toBeString();
    expect(result.data.FeaturedBundle.Bundle.Items).toBeArray();
    expect(result.data.FeaturedBundle.Bundle.TotalDiscountPercent).toBeNumber();
    expect(result.data.FeaturedBundle.Bundle.WholesaleOnly).toBeBoolean();
    expect(
      result.data.FeaturedBundle.BundleRemainingDurationInSeconds,
    ).toBeNumber();
    expect(result.data.FeaturedBundle.Bundles).toBeArray();
  });
});
