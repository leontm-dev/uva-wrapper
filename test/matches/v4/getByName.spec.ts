import { describe, expect, test } from "bun:test";
import { UnofficialValorantAPI } from "../../../src";

describe("v4_MatchesCategory.getByName", () => {
  const v4 = new UnofficialValorantAPI(process.env.KEY || "").Matches.v4;

  test("throws an error for empty inputs", async () => {
    await expect(v4.getByName("", "", "", "")).rejects.toThrow();
  });

  test("responds with proper data", async () => {
    const result = await v4.getByName("eu", "pc", "LeonTM", "EUWTM");

    expect(result.data).toBeDefined();
    expect(result.status).toBeNumber();
    expect(result.data).toBeArray();
  });
});
