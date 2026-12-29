import { describe, expect, test } from "bun:test";
import { UnofficialValorantAPI } from "../../../src";
import { v1_PremierHistoryCategory } from "../../../src/premier-history/v1";

describe("v1_PremierHistoryCategory", () => {
  const v1 = new UnofficialValorantAPI(process.env.KEY || "").Premier_History.v1;

  test("is defined", () => {
    expect(v1).toBeInstanceOf(v1_PremierHistoryCategory);
  });

  test("has getByName function", () => {
    expect(v1.getByName).toBeDefined();
  });

  test("has getById function", () => {
    expect(v1.getById).toBeDefined();
  });
});
