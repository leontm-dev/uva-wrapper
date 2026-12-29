import { describe, expect, test } from "bun:test";
import { UnofficialValorantAPI } from "../../../src";
import { v2_MMRCategory } from "../../../src/mmr/v2";

describe("v2_MMRCategory", () => {
  const v2 = new UnofficialValorantAPI(process.env.KEY || "").MMR.v2;

  test("is defined", () => {
    expect(v2).toBeInstanceOf(v2_MMRCategory);
  });

  test("has getByName function", () => {
    expect(v2.getByName).toBeDefined();
  });

  test("has getByPuuid function", () => {
    expect(v2.getByPuuid).toBeDefined();
  });
});
