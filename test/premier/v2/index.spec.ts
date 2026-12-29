import { describe, expect, test } from "bun:test";
import { UnofficialValorantAPI } from "../../../src";
import { v2_PremierCategory } from "../../../src/premier/v2";

describe("v2_PremierCategory", () => {
  const v2 = new UnofficialValorantAPI("").Premier.v2;

  test("is present", () => {
    expect(v2).toBeInstanceOf(v2_PremierCategory);
  });

  test("has getById function", () => {
    expect(v2.getById).toBeDefined();
  });

  test("has getByName function", () => {
    expect(v2.getByName).toBeDefined();
  });

  test("has getByPlayerName function", () => {
    expect(v2.getByPlayerName).toBeDefined();
  });

  test("has getByPuuid function", () => {
    expect(v2.getByPuuid).toBeDefined();
  });
});
