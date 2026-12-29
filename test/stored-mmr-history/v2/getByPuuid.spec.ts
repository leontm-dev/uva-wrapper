import { describe, expect, test } from "bun:test";
import { UnofficialValorantAPI } from "../../../src";
import { Affinity } from "../../../src/types/affinity.type";
import { Platform } from "../../../src/types/platform.type";

describe("v2_StoredMMRHistoryCategory.getByPuuid", () => {
  const v2 = new UnofficialValorantAPI(process.env.KEY || "").Stored_MMR_History
    .v2;

  test("throws an error for empty inputs", async () => {
    await expect(
      v2.getByPuuid(Affinity.Europe, Platform.PC, ""),
    ).rejects.toThrow();
  });

  test("responds with proper data", async () => {
    const result = await v2.getByPuuid(
      Affinity.Europe,
      Platform.PC,
      "5202f4ae-bfbb-5912-a012-d31d20302748",
    );

    expect(result.data).toBeDefined();
    expect(result.status).toBeNumber();
    expect(result.results).toBeObject();
    expect(result.results.after).toBeNumber();
    expect(result.results.before).toBeNumber();
    expect(result.results.returned).toBeNumber();
    expect(result.results.total).toBeNumber();
    expect(result.data).toBeArray();
  });
});
