import { describe, expect, test } from "bun:test";
import { UnofficialValorantAPI } from "../../src";
import { CrosshairCategory } from "../../src/crosshair";

describe("CrosshairCategory", () => {
  const category = new UnofficialValorantAPI(process.env.KEY || "").Crosshair;

  test("is present", () => {
    expect(category).toBeInstanceOf(CrosshairCategory);
  });

  test("has v1 property", () => {
    expect(category.v1).toBeDefined();
  });
});
