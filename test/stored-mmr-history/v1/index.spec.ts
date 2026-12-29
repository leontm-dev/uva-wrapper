import { describe, expect, test } from "bun:test";
import { UnofficialValorantAPI } from "../../../src";
import { v1_StoredMMRHistoryCategory } from "../../../src/stored-mmr-history/v1";

describe("v1_StoredMMRHistoryCategory", () => {
  const v1 = new UnofficialValorantAPI(process.env.KEY || "").Stored_MMR_History.v1;

  test("is defined", () => {
    expect(v1).toBeInstanceOf(v1_StoredMMRHistoryCategory);
  });

  test("has getByName function", () => {
    expect(v1.getByName).toBeDefined();
  });

  test("has getByPuuid function", () => {
    expect(v1.getByPuuid).toBeDefined();
  });
});
