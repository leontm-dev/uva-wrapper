import { describe, expect, test } from "bun:test";
import { UnofficialValorantAPI } from "../../../src";
import { v2_MMRHistoryCategory } from "../../../src/mmr-history/v2";

describe("v2_MMRHistoryCategory", () => {
  const v2 = new UnofficialValorantAPI(process.env.KEY || "").MMR_History.v2;

  test("is defined", () => {
    expect(v2).toBeInstanceOf(v2_MMRHistoryCategory);
  });

  test("has getByName function", () => {
    expect(v2.getByName).toBeDefined();
  });

  test("has getByPuuid function", () => {
    expect(v2.getByPuuid).toBeDefined();
  });
});
