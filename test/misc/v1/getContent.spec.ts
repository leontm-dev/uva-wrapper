import { describe, expect, test } from "bun:test";
import { UnofficialValorantAPI } from "../../../src";

describe("v1_MiscCategory.getContent", () => {
  const v1 = new UnofficialValorantAPI(process.env.KEY || "").Misc.v1;

  test("returns game content", async () => {
    const result = await v1.getContent();

    expect(result.data).toBeDefined();
    expect(result.status).toBeNumber();
    expect(result.data).toBeObject();
  });

  test("throws an error for an empty locale", async () => {
    await expect(v1.getContent("")).rejects.toThrow();
  });
});
