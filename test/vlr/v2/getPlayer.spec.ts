import { describe, expect, test } from "bun:test";
import { UnofficialValorantAPI } from "../../../src";
import { exec } from "node:child_process";

describe("v2_VlrCategory.getPlayer", () => {
  const v2 = new UnofficialValorantAPI(process.env.KEY || "").Vlr.v2;

  test("responds with proper data", async () => {
    const result = await v2.getPlayer(62593);

    expect(result.data).toBeDefined();
    expect(result.status).toBeNumber();
    expect(result.data.agent_stats).toBeArray();
    expect(result.data.avatar).toBeString();
    expect(result.data.country).toBeObject();
    expect(result.data.country.name).toBeString();
    expect(result.data.country.code).toBeString();
    expect(result.data.current_teams).toBeArray();
    expect(result.data.event_placements).toBeArray();
    expect(result.data.id).toBeNumber();
    expect(result.data.name).toBeString();
    expect(result.data.past_teams).toBeArray();
    expect(result.data.real_name).toBeString();
    expect(result.data.socials).toBeArray();
    expect(result.data.total_winnings).toBeString();
  });
});
