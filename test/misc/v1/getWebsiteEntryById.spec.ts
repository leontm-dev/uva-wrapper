import { describe, expect, test } from "bun:test";
import { UnofficialValorantAPI } from "../../../src";

describe("v1_MiscCategory.getWebsiteEntryById", () => {
  const v1 = new UnofficialValorantAPI(process.env.KEY || "").Misc.v1;

  test("throws an error for empty inputs", async () => {
    await expect(v1.getWebsiteEntryById("", "")).rejects.toThrow();
  });

  test("responds with proper data", async () => {
    const result = await v1.getWebsiteEntryById("2", "de-de");

    expect(result.data).toBeDefined();
    expect(result.status).toBeNumber();
    expect(result.data).toBeArray();
  });
});
