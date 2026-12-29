import { describe, expect, test } from "bun:test";
import { UnofficialValorantAPI } from "../../../src";

describe("v2_StoredMMRHistoryCategory.getByName", () => {
  const v2 = new UnofficialValorantAPI(process.env.KEY || "").Stored_MMR_History.v2;

  test("throws an error for empty inputs", async () => {
    await expect(v2.getByName("", "", "", "")).rejects.toThrow();
  });
});
