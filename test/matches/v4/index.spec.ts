import { describe, expect, test } from "bun:test";
import { UnofficialValorantAPI } from "../../../src";
import { v4_MatchesCategory } from "../../../src/matches/v4";

describe("v4_MatchesCategory", () => {
  const v4 = new UnofficialValorantAPI(process.env.KEY || "").Matches.v4;

  test("is defined", () => {
    expect(v4).toBeInstanceOf(v4_MatchesCategory);
  });

  test("has getByName function", () => {
    expect(v4.getByName).toBeDefined();
  });

  test("has getByPuuid function", () => {
    expect(v4.getByPuuid).toBeDefined();
  });
});
