import { describe, expect, test } from "bun:test";
import { UnofficialValorantAPI } from "../../../src";

describe("v1_PremierCategory.search", () => {
  const v1 = new UnofficialValorantAPI(process.env.KEY || "").Premier.v1;

  test("throws an error for empty search criteria", async () => {
    await expect(v1.search("", "", "", "")).rejects.toThrow();
  });

  test("responds with proper data", async () => {
    const result = await v1.search("GT Flux", "GTF");

    expect(result.data).toBeDefined();
    expect(result.status).toBeNumber();
    expect(result.data).toBeArray();
  });
});
