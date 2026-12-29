import { describe, expect, test } from "bun:test";
import { UnofficialValorantAPI } from "../../../src";

describe("v2_VlrCategory.getTeam", () => {
  const v2 = new UnofficialValorantAPI(process.env.KEY || "").Vlr.v2;

  test("responds with proper data", async () => {
    const result = await v2.getTeam(21541);

    expect(result.data).toBeDefined();
    expect(result.status).toBeNumber();
    expect(result.data.country).toBeDefined();
    if (result.data.country) {
      expect(result.data.country).toBeObject();
      expect(result.data.country.code).toBeString();
      expect(result.data.country.name).toBeString();
    }
    expect(result.data.event_placements).toBeArray();
    expect(result.data.id).toBeNumber();
    expect(result.data.logo).toBeDefined();
    expect(result.data.name).toBeString();
    expect(result.data.roster).toBeArray();
    expect(result.data.socials).toBeArray();
    expect(result.data.tag).toBeDefined();
    expect(result.data.total_winnings).toBeDefined();
  });
});
