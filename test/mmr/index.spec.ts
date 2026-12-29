import { describe, expect, test } from "bun:test";
import { UnofficialValorantAPI } from "../../src";
import { MMRCategory } from "../../src/mmr";

describe("MMRCategory", () => {
  const category = new UnofficialValorantAPI(process.env.KEY || "").MMR;

  test("is present", () => {
    expect(category).toBeInstanceOf(MMRCategory);
  });

  test("has v1 property", () => {
    expect(category.v1).toBeDefined();
  });

  test("has v2 property", () => {
    expect(category.v2).toBeDefined();
  });

  test("has v3 property", () => {
    expect(category.v3).toBeDefined();
  });
});
