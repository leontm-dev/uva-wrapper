import { describe, expect, test } from "bun:test";
import { UnofficialValorantAPI } from "../../../src";
import { v1_PremiumCategory } from "../../../src/premium/v1";

describe("v1_PremiumCategory", () => {
  const v1 = new UnofficialValorantAPI("").Premium.v1;

  test("is present", () => {
    expect(v1).toBeInstanceOf(v1_PremiumCategory);
  });

  test("has addWebhookUser function", () => {
    expect(v1.addWebhookUser).toBeDefined();
  });

  test("has deleteWebhookUser function", () => {
    expect(v1.deleteWebhookUser).toBeDefined();
  });

  test("has getWebhookSettings function", () => {
    expect(v1.getWebhookSettings).toBeDefined();
  });

  test("has updateWebhookUser function", () => {
    expect(v1.updateWebhookUser).toBeDefined();
  });
});
