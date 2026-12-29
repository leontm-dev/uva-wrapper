import { describe, expect, test } from "bun:test";
import { UnofficialValorantAPI } from "../../../src";
import { Affinity } from "../../../src/types/affinity.type";

describe("v1_MMRHistoryCategory.getByName", () => {
  const v1 = new UnofficialValorantAPI(process.env.KEY || "").MMR_History.v1;

  test("throws an error for empty inputs", async () => {
    await expect(v1.getByName(Affinity.Europe, "", "")).rejects.toThrow();
  });

  test("responds with proper data", async () => {
    const result = await v1.getByName(Affinity.Europe, "LeonTM", "EUWTM");

    expect(result.data).toBeDefined();
    expect(result.status).toBeNumber();
    expect(result.name).toBeString();
    expect(result.tag).toBeString();
    expect(result.data).toBeArray();
  });
});
