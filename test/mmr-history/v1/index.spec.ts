import { describe, expect, test } from "bun:test";
import { UnofficialValorantAPI } from "../../../src";
import { v1_MMRHistoryCategory } from "../../../src/mmr-history/v1";

describe("v1_MMRHistoryCategory", () => {
  const v1 = new UnofficialValorantAPI(process.env.KEY || "").MMR_History.v1;

  test("is defined", () => {
    expect(v1).toBeInstanceOf(v1_MMRHistoryCategory);
  });

  test("has getByName function", () => {
    expect(v1.getByName).toBeDefined();
  });

  test("has getByPuuid function", () => {
    expect(v1.getByPuuid).toBeDefined();
  });
});
