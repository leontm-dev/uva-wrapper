import { describe, expect, test } from "bun:test";
import { UnofficialValorantAPI } from "../../../src";
import { v1_MMRCategory } from "../../../src/mmr/v1";

describe("v1_MMRCategory", () => {
  const v1 = new UnofficialValorantAPI(process.env.KEY || "").MMR.v1;

  test("is defined", () => {
    expect(v1).toBeInstanceOf(v1_MMRCategory);
  });

  test("has getByName function", () => {
    expect(v1.getByName).toBeDefined();
  });

  test("has getByPuuid function", () => {
    expect(v1.getByPuuid).toBeDefined();
  });
});
