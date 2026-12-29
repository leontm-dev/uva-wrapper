import { describe, expect, test } from "bun:test";
import { UnofficialValorantAPI } from "../../src";
import { StoredMMRHistoryCategory } from "../../src/stored-mmr-history";

describe("StoredMMRHistoryCategory", () => {
  const category = new UnofficialValorantAPI(process.env.KEY || "").Stored_MMR_History;

  test("is present", () => {
    expect(category).toBeInstanceOf(StoredMMRHistoryCategory);
  });

  test("has v1 property", () => {
    expect(category.v1).toBeDefined();
  });

  test("has v2 property", () => {
    expect(category.v2).toBeDefined();
  });
});
