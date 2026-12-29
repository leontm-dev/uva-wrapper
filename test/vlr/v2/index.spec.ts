import { describe, expect, test } from "bun:test";
import { UnofficialValorantAPI } from "../../../src";
import { v2_VlrCategory } from "../../../src/vlr/v2";

describe("v2_VlrCategory", () => {
  const v2 = new UnofficialValorantAPI(process.env.KEY || "").Vlr.v2;

  test("is defined", () => {
    expect(v2).toBeInstanceOf(v2_VlrCategory);
  });

  test("has getEsportsEvents function", () => {
    expect(v2.getEsportsEvents).toBeDefined();
  });

  test("has getEventMatches function", () => {
    expect(v2.getEventMatches).toBeDefined();
  });

  test("has getMatchDetails function", () => {
    expect(v2.getMatchDetails).toBeDefined();
  });

  test("has getTeam function", () => {
    expect(v2.getTeam).toBeDefined();
  });

  test("has getTeamMatches function", () => {
    expect(v2.getTeamMatches).toBeDefined();
  });

  test("has getTeamTransactions function", () => {
    expect(v2.getTeamTransactions).toBeDefined();
  });

  test("has getPlayer function", () => {
    expect(v2.getPlayer).toBeDefined();
  });

  test("has getPlayerMatches function", () => {
    expect(v2.getPlayerMatches).toBeDefined();
  });
});
