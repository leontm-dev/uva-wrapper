import { describe, test, expect } from "bun:test";
import { UnofficialValorantAPI } from "../../src";
import { PremiumCategory } from "../../src/premium";
import { v1_PremiumCategory } from "../../src/premium/v1";

describe("PremiumCategory", () => {
  const premiumCategory = new UnofficialValorantAPI("").Premium;

  test("is present", () => {
    expect(premiumCategory).toBeInstanceOf(PremiumCategory);
  });

  test("has v1 attribute", () => {
    expect(premiumCategory.v1).toBeInstanceOf(v1_PremiumCategory);
  });
});
