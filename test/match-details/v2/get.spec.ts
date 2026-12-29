import { describe, expect, test } from "bun:test";
import { UnofficialValorantAPI } from "../../../src";

describe("v2_MatchDetailsCategory.get", () => {
  const v2 = new UnofficialValorantAPI(process.env.KEY || "").Match_Details.v2;

  test("throws an error for an empty match ID", async () => {
    await expect(v2.get("")).rejects.toThrow();
  });

  test("responds with proper data", async () => {
    const result = await v2.get("6005b6aa-88f3-44d0-9719-477187395a61");

    expect(result.data).toBeDefined();
    expect(result.status).toBeNumber();
    expect(result.data.coaches).toBeArray();
    expect(result.data.kills).toBeArray();
    expect(result.data.metadata).toBeObject();
    expect(result.data.metadata.cluster).toBeDefined();
    expect(result.data.metadata.game_length).toBeNumber();
    expect(result.data.metadata.game_start).toBeNumber();
    expect(result.data.metadata.game_start_patched).toBeString();
    expect(result.data.metadata.game_version).toBeString();
    expect(result.data.metadata.map).toBeDefined();
    expect(result.data.metadata.matchid).toBeString();
    expect(result.data.metadata.mode).toBeDefined();
    expect(result.data.metadata.mode_id).toBeString();
    expect(result.data.metadata.platform).toBeString();
    expect(result.data.metadata.premier_info).toBeObject();
    expect(result.data.metadata.premier_info.matchup_id).toBeDefined();
    expect(result.data.metadata.premier_info.tournament_id).toBeDefined();
    expect(result.data.metadata.queue).toBeDefined();
    expect(result.data.metadata.region).toBeDefined();
    expect(result.data.metadata.rounds_played).toBeNumber();
    expect(result.data.metadata.season_id).toBeString();
    expect(result.data.observers).toBeArray();
    expect(result.data.players).toBeObject();
    expect(result.data.players.all_players).toBeArray();
    expect(result.data.players.blue).toBeArray();
    expect(result.data.players.red).toBeArray();
    expect(result.data.rounds).toBeArray();
    expect(result.data.teams).toBeObject();
    expect(result.data.teams.blue).toBeObject();
    expect(result.data.teams.blue.has_won).toBeDefined();
    expect(result.data.teams.blue.roster).toBeDefined();
    if (result.data.teams.blue.roster) {
      expect(result.data.teams.blue.roster.customization).toBeObject();
      expect(result.data.teams.blue.roster.customization.icon).toBeString();
      expect(result.data.teams.blue.roster.customization.image).toBeString();
      expect(
        result.data.teams.blue.roster.customization.primary_color,
      ).toBeString();
      expect(
        result.data.teams.blue.roster.customization.secondary_color,
      ).toBeString();
      expect(
        result.data.teams.blue.roster.customization.tertiary_color,
      ).toBeString();
      expect(result.data.teams.blue.roster.id).toBeString();
      expect(result.data.teams.blue.roster.members).toBeArray();
      expect(result.data.teams.blue.roster.name).toBeString();
      expect(result.data.teams.blue.roster.tag).toBeString();
    }
    expect(result.data.teams.blue.rounds_lost).toBeDefined();
    expect(result.data.teams.blue.rounds_won).toBeDefined();
    expect(result.data.teams.red).toBeObject();
    expect(result.data.teams.red.has_won).toBeDefined();
    expect(result.data.teams.red.roster).toBeDefined();
    if (result.data.teams.red.roster) {
      expect(result.data.teams.red.roster.customization).toBeObject();
      expect(result.data.teams.red.roster.customization.icon).toBeString();
      expect(result.data.teams.red.roster.customization.image).toBeString();
      expect(
        result.data.teams.red.roster.customization.primary_color,
      ).toBeString();
      expect(
        result.data.teams.red.roster.customization.secondary_color,
      ).toBeString();
      expect(
        result.data.teams.red.roster.customization.tertiary_color,
      ).toBeString();
      expect(result.data.teams.red.roster.id).toBeString();
      expect(result.data.teams.red.roster.members).toBeArray();
      expect(result.data.teams.red.roster.name).toBeString();
      expect(result.data.teams.red.roster.tag).toBeString();
    }
    expect(result.data.teams.red.rounds_lost).toBeDefined();
    expect(result.data.teams.red.rounds_won).toBeDefined();
  });
});
