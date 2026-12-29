import { describe, expect, test } from "bun:test";
import { UnofficialValorantAPI } from "../../../src";

describe("v4_MatchDetailsCategory.get", () => {
  const v4 = new UnofficialValorantAPI(process.env.KEY || "").Match_Details.v4;

  test("throws an error for empty inputs", async () => {
    await expect(v4.get("", "")).rejects.toThrow();
  });

  test("responds with proper data", async () => {
    const result = await v4.get("eu", "6005b6aa-88f3-44d0-9719-477187395a61");

    expect(result.data).toBeDefined();
    expect(result.status).toBeNumber();
    expect(result.data.coaches).toBeArray();
    expect(result.data.kills).toBeArray();
    expect(result.data.metadata).toBeObject();
    expect(result.data.metadata.cluster).toBeDefined();
    expect(result.data.metadata.game_length_in_ms).toBeNumber();
    expect(result.data.metadata.game_version).toBeString();
    expect(result.data.metadata.is_completed).toBeBoolean();
    expect(result.data.metadata.map).toBeObject();
    expect(result.data.metadata.map.id).toBeString();
    expect(result.data.metadata.map.name).toBeString();
    expect(result.data.metadata.match_id).toBeString();
    expect(result.data.metadata.party_rr_penaltys).toBeArray();
    expect(result.data.metadata.platform).toBeString();
    expect(result.data.metadata.premier).toBeDefined();
    expect(result.data.metadata.queue).toBeObject();
    expect(result.data.metadata.queue.id).toBeString();
    expect(result.data.metadata.queue.mode_type).toBeDefined();
    expect(result.data.metadata.queue.name).toBeDefined();
    expect(result.data.metadata.region).toBeString();
    expect(result.data.metadata.season).toBeObject();
    expect(result.data.metadata.season.id).toBeString();
    expect(result.data.metadata.season.short).toBeString();
    expect(result.data.metadata.started_at).toBeString();
    expect(result.data.observers).toBeArray();
    expect(result.data.players).toBeArray();
    expect(result.data.rounds).toBeArray();
    expect(result.data.teams).toBeArray();
  });
});
