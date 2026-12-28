import { describe, expect, test } from "bun:test";
import { UnofficialValorantAPI } from "../src";

describe("UnofficialValorantApi", () => {
  const uva = new UnofficialValorantAPI("");

  test("is present", () => {
    expect(uva).toBeInstanceOf(UnofficialValorantAPI);
  });

  test("has Account property", () => {
    expect(uva.Account).toBeDefined();
  });

  test("has Crosshair property", () => {
    expect(uva.Crosshair).toBeDefined();
  });

  test("has Esports property", () => {
    expect(uva.Esports).toBeDefined();
  });

  test("has Leaderboard property", () => {
    expect(uva.Leaderboard).toBeDefined();
  });

  test("has MMR property", () => {
    expect(uva.MMR).toBeDefined();
  });

  test("has MMR_History property", () => {
    expect(uva.MMR_History).toBeDefined();
  });

  test("has Match_Details property", () => {
    expect(uva.Match_Details).toBeDefined();
  });

  test("has Matches property", () => {
    expect(uva.Matches).toBeDefined();
  });

  test("has Misc property", () => {
    expect(uva.Misc).toBeDefined();
  });

  test("has Premier property", () => {
    expect(uva.Premier).toBeDefined();
  });

  test("has Premier_History property", () => {
    expect(uva.Premier_History).toBeDefined();
  });

  test("has Premier_Leaderboard property", () => {
    expect(uva.Premier_Leaderboard).toBeDefined();
  });

  test("has Premium property", () => {
    expect(uva.Premium).toBeDefined();
  });

  test("has Store property", () => {
    expect(uva.Store).toBeDefined();
  });

  test("has Stored_MMR_History property", () => {
    expect(uva.Stored_MMR_History).toBeDefined();
  });

  test("has Stored_Matches property", () => {
    expect(uva.Stored_Matches).toBeDefined();
  });

  test("has Vlr property", () => {
    expect(uva.Vlr).toBeDefined();
  });
});
