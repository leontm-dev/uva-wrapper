import { describe, expect, test } from "bun:test";
import { UnofficialValorantAPI } from "../../src";
import { StoredMatchesCategory } from "../../src/stored-matches";

describe("StoredMatchesCategory", () => {
  const category = new UnofficialValorantAPI(process.env.KEY || "").Stored_Matches;

  test("is present", () => {
    expect(category).toBeInstanceOf(StoredMatchesCategory);
  });

  test("has v1 property", () => {
    expect(category.v1).toBeDefined();
  });
});
