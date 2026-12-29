import { describe, expect, test } from "bun:test";
import { UnofficialValorantAPI } from "../../src";
import { StoreCategory } from "../../src/store";

describe("StoreCategory", () => {
  const category = new UnofficialValorantAPI(process.env.KEY || "").Store;

  test("is present", () => {
    expect(category).toBeInstanceOf(StoreCategory);
  });

  test("has getFeaturedItems function", () => {
    expect(category.getFeaturedItems).toBeDefined();
  });

  test("has getOffers function", () => {
    expect(category.getOffers).toBeDefined();
  });
});
