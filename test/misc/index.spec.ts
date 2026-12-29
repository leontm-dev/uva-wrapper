import { describe, expect, test } from "bun:test";
import { UnofficialValorantAPI } from "../../src";
import { MiscCategory } from "../../src/misc";

describe("MiscCategory", () => {
  const category = new UnofficialValorantAPI(process.env.KEY || "").Misc;

  test("is present", () => {
    expect(category).toBeInstanceOf(MiscCategory);
  });

  test("has v1 property", () => {
    expect(category.v1).toBeDefined();
  });
});
