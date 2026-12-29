import { describe, expect, test } from "bun:test";
import { UnofficialValorantAPI } from "../../src";
import { VlrCategory } from "../../src/vlr";

describe("VlrCategory", () => {
  const category = new UnofficialValorantAPI(process.env.KEY || "").Vlr;

  test("is present", () => {
    expect(category).toBeInstanceOf(VlrCategory);
  });

  test("has v2 property", () => {
    expect(category.v2).toBeDefined();
  });
});
