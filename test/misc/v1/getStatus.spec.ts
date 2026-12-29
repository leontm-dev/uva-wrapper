import { describe, expect, test } from "bun:test";
import { UnofficialValorantAPI } from "../../../src";
import { Affinity } from "../../../src/types/affinity.type";

describe("v1_MiscCategory.getStatus", () => {
  const v1 = new UnofficialValorantAPI(process.env.KEY || "").Misc.v1;

  test("responds with proper data", async () => {
    const result = await v1.getStatus(Affinity.Europe);

    expect(result.data).toBeDefined();
    expect(result.status).toBeNumber();
    expect(result.data.incidents).toBeArray();
    expect(result.data.maintenances).toBeArray();
  });
});
