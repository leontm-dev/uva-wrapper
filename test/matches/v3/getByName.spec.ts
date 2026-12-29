import { describe, expect, test } from "bun:test";
import { UnofficialValorantAPI } from "../../../src";

describe("v3_MatchesCategory.getByName", () => {
  const v3 = new UnofficialValorantAPI(process.env.KEY || "").Matches.v3;

  test("throws an error for empty inputs", async () => {
    await expect(v3.getByName("", "", "")).rejects.toThrow();
  });

  test("responds with proper data", async () => {
    const result = await v3.getByName("eu", "LeonTM", "EUWTM");

    expect(result.data).toBeDefined();
    expect(result.status).toBeNumber();
    expect(result.data).toBeArray();
  });
});
