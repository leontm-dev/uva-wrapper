import { describe, expect, test } from "bun:test";
import { UnofficialValorantAPI } from "../../../src";

describe("v3_MatchesCategory.getByPuuid", () => {
  const v3 = new UnofficialValorantAPI(process.env.KEY || "").Matches.v3;

  test("throws an error for empty inputs", async () => {
    await expect(v3.getByPuuid("", "")).rejects.toThrow();
  });

  test("responds with proper data", async () => {
    const result = await v3.getByPuuid(
      "eu",
      "5202f4ae-bfbb-5912-a012-d31d20302748",
    );

    expect(result.data).toBeDefined();
    expect(result.status).toBeNumber();
    expect(result.data).toBeArray();
  });
});
