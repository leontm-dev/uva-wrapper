import { describe, expect, test } from "bun:test";
import { UnofficialValorantAPI } from "../../../src";
import { Affinity } from "../../../src/types/affinity.type";

describe("v1_MiscCategory.getGameVersion", () => {
  const v1 = new UnofficialValorantAPI(process.env.KEY || "").Misc.v1;

  test("responds with proper data", async () => {
    const result = await v1.getGameVersion(Affinity.Europe);

    expect(result.data).toBeDefined();
    expect(result.status).toBeNumber();
    expect(result.data.branch).toBeString();
    expect(result.data.build_date).toBeString();
    expect(result.data.build_ver).toBeString();
    expect(result.data.last_checked).toBeString();
    expect(result.data.region).toBeString();
    expect(result.data.version).toBeNumber();
    expect(result.data.version_for_api).toBeString();
  });
});
