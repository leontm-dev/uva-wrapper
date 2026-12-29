import { describe, expect, test } from "bun:test";
import { UnofficialValorantAPI } from "../../../src";
import { v1_StoredMatchesCategory } from "../../../src/stored-matches/v1";

describe("v1_StoredMatchesCategory", () => {
  const v1 = new UnofficialValorantAPI(process.env.KEY || "").Stored_Matches.v1;

  test("is defined", () => {
    expect(v1).toBeInstanceOf(v1_StoredMatchesCategory);
  });

  test("has getByName function", () => {
    expect(v1.getByName).toBeDefined();
  });

  test("has getByPuuid function", () => {
    expect(v1.getByPuuid).toBeDefined();
  });
});
