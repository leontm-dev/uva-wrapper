import { describe, expect, test } from "bun:test";
import { UnofficialValorantAPI } from "../../../src";

describe("v2_VlrCategory.getEventMatches", () => {
  const v2 = new UnofficialValorantAPI(process.env.KEY || "").Vlr.v2;

  test("responds with proper data", async () => {
    const result = await v2.getEventMatches(3128);

    expect(result.data).toBeDefined();
    expect(result.status).toBeNumber();
    expect(result.data).toBeArray();
  });
});
