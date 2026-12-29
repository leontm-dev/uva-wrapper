import { describe, expect, test } from "bun:test";
import { UnofficialValorantAPI } from "../../src";
import { EsportsCategory } from "../../src/esports";

describe("EsportsCategory", () => {
  const category = new UnofficialValorantAPI(process.env.KEY || "").Esports;

  test("is present", () => {
    expect(category).toBeInstanceOf(EsportsCategory);
  });

  test("has v1 property", () => {
    expect(category.v1).toBeDefined();
  });
});
