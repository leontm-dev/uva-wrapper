import { describe, expect, test } from "bun:test";
import { UnofficialValorantAPI } from "../../../src";
import { v3_MatchesCategory } from "../../../src/matches/v3";

describe("v3_MatchesCategory", () => {
  const v3 = new UnofficialValorantAPI(process.env.KEY || "").Matches.v3;

  test("is defined", () => {
    expect(v3).toBeInstanceOf(v3_MatchesCategory);
  });

  test("has getByName function", () => {
    expect(v3.getByName).toBeDefined();
  });

  test("has getByPuuid function", () => {
    expect(v3.getByPuuid).toBeDefined();
  });
});
