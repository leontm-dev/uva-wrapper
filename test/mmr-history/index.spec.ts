import { describe, expect, test } from "bun:test";
import { UnofficialValorantAPI } from "../../src";
import { MMRHistoryCategory } from "../../src/mmr-history";

describe("MMRHistoryCategory", () => {
  const category = new UnofficialValorantAPI(process.env.KEY || "").MMR_History;

  test("is present", () => {
    expect(category).toBeInstanceOf(MMRHistoryCategory);
  });

  test("has v1 property", () => {
    expect(category.v1).toBeDefined();
  });

  test("has v2 property", () => {
    expect(category.v2).toBeDefined();
  });
});
