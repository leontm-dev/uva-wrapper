import { describe, test, expect } from "bun:test";
import { UnofficialValorantAPI } from "../../../src";
import { v1_PremierCategory } from "../../../src/premier/v1";

describe("v1_PremierCategory", () => {
  const v1 = new UnofficialValorantAPI("").Premier.v1;

  test("is present", () => {
    expect(v1).toBeInstanceOf(v1_PremierCategory);
  });

  test("has getById function", () => {
    expect(v1.getById).toBeDefined();
  });

  test("has getByName function", () => {
    expect(v1.getByName).toBeDefined();
  });

  test("has search function", () => {
    expect(v1.search).toBeDefined();
  });
});
