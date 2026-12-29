import { describe, expect, test } from "bun:test";
import { UnofficialValorantAPI } from "../../../src";

describe("v1_MiscCategory.getWebsiteContent", () => {
  const v1 = new UnofficialValorantAPI(process.env.KEY || "").Misc.v1;

  test("throws an error for empty inputs", async () => {
    await expect(v1.getWebsiteContent("")).rejects.toThrow();
  });

  test("responds with proper data", async () => {
    const result = await v1.getWebsiteContent("de-de");

    expect(result.data).toBeDefined();
    expect(result.status).toBeNumber();
    expect(result.data).toBeArray();
  });
});
