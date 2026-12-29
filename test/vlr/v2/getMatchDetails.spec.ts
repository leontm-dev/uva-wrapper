import { describe, expect, test } from "bun:test";
import { UnofficialValorantAPI } from "../../../src";

describe("v2_VlrCategory.getMatchDetails", () => {
  const v2 = new UnofficialValorantAPI(process.env.KEY || "").Vlr.v2;

  test("responds with proper data", async () => {
    const result = await v2.getMatchDetails(755318);

    expect(result.data).toBeDefined();
    expect(result.status).toBeNumber();
    expect(result.data.economy).toBeDefined();
    if (result.data.economy) {
      expect(result.data.economy.teams).toBeArray();
    }
    expect(result.data.games).toBeArray();
    expect(result.data.head_to_head).toBeArray();
    expect(result.data.metadata).toBeObject();
    expect(result.data.metadata.date).toBeString();
    expect(result.data.metadata.event).toBeObject();
    expect(result.data.metadata.event.icon).toBeString();
    expect(result.data.metadata.event.id).toBeNumber();
    expect(result.data.metadata.event.series).toBeString();
    expect(result.data.metadata.event.slug).toBeString();
    expect(result.data.metadata.event.title).toBeString();
    expect(result.data.metadata.format).toBeString();
    expect(result.data.metadata.note).toBeString();
    expect(result.data.metadata.patch).toBeString();
    expect(result.data.metadata.status).toBeString();
    expect(result.data.past_matches).toBeArray();
    expect(result.data.performance).toBeDefined();
    if (result.data.performance) {
      expect(result.data.performance).toBeObject();
      expect(result.data.performance.kill_matrix).toBeArray();
      expect(result.data.performance.player_performances).toBeArray();
    }
    expect(result.data.streams).toBeArray();
    expect(result.data.teams).toBeArray();
    expect(result.data.vods).toBeArray();
  });
});
