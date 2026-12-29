import { describe, expect, test } from "bun:test";
import { UnofficialValorantAPI } from "../../../src";
import { v4_MatchDetailsCategory } from "../../../src/match-details/v4";

describe("v4_MatchDetailsCategory", () => {
  const v4 = new UnofficialValorantAPI(process.env.KEY || "").Match_Details.v4;

  test("is defined", () => {
    expect(v4).toBeInstanceOf(v4_MatchDetailsCategory);
  });

  test("has get function", () => {
    expect(v4.get).toBeDefined();
  });
});
