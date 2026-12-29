import { describe, expect, test } from "bun:test";
import { UnofficialValorantAPI } from "../../src";
import { PremierHistoryCategory } from "../../src/premier-history";

describe("PremierHistoryCategory", () => {
  const category = new UnofficialValorantAPI(process.env.KEY || "").Premier_History;

  test("is present", () => {
    expect(category).toBeInstanceOf(PremierHistoryCategory);
  });

  test("has v1 property", () => {
    expect(category.v1).toBeDefined();
  });
});
