import { describe, expect, test } from "bun:test";
import { UnofficialValorantAPI } from "../../../src";
import { Affinity } from "../../../src/types/affinity.type";
import { Platform } from "../../../src/types/platform.type";

describe("v1_MiscCategory.getRawRiotAPIData", () => {
  const v1 = new UnofficialValorantAPI(process.env.KEY || "").Misc.v1;

  test("responds with proper data", async () => {
    const result = await v1.getRawRiotAPIData(
      Affinity.Europe,
      "competitiveupdates",
      "",
      Platform.PC,
      "",
    );

    expect(result.data).toBeDefined();
    expect(result.status).toBeNumber();
    expect(result.data).toBeArray();
  });
});
