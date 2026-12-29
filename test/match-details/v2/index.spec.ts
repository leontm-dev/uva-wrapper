import { describe, expect, test } from "bun:test";
import { UnofficialValorantAPI } from "../../../src";
import { v2_MatchDetailsCategory } from "../../../src/match-details/v2";

describe("v2_MatchDetailsCategory", () => {
  const v2 = new UnofficialValorantAPI(process.env.KEY || "").Match_Details.v2;

  test("is defined", () => {
    expect(v2).toBeInstanceOf(v2_MatchDetailsCategory);
  });

  test("has get function", () => {
    expect(v2.get).toBeDefined();
  });
});
