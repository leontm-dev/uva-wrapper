import { describe, expect, test } from "bun:test";
import { UnofficialValorantAPI } from "../../../src";
import { Affinity } from "../../../src/types/affinity.type";

describe("v1_MiscCategory.getQueueStatus", () => {
  const v1 = new UnofficialValorantAPI(process.env.KEY || "").Misc.v1;

  test("responds with proper data", async () => {
    const result = await v1.getQueueStatus(Affinity.Europe);

    expect(result.data).toBeDefined();
    expect(result.status).toBeNumber();
    expect(result.data).toBeArray();
  });
});
