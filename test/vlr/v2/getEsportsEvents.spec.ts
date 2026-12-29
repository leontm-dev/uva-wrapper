import { describe, expect, test } from "bun:test";
import { UnofficialValorantAPI } from "../../../src";

describe("v2_VlrCategory.getEsportsEvents", () => {
  const v2 = new UnofficialValorantAPI(process.env.KEY || "").Vlr.v2;

  test("returns esports events", async () => {
    const result = await v2.getEsportsEvents();

    expect(result.data).toBeDefined();
    expect(result.status).toBeNumber();
    expect(result.data).toBeArray();
  });
});
