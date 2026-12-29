import { describe, expect, test } from "bun:test";
import { UnofficialValorantAPI } from "../../../src";
import { v3_MMRCategory } from "../../../src/mmr/v3";

describe("v3_MMRCategory", () => {
  const v3 = new UnofficialValorantAPI(process.env.KEY || "").MMR.v3;

  test("is defined", () => {
    expect(v3).toBeInstanceOf(v3_MMRCategory);
  });

  test("has getByName function", () => {
    expect(v3.getByName).toBeDefined();
  });

  test("has getByPuuid function", () => {
    expect(v3.getByPuuid).toBeDefined();
  });
});
