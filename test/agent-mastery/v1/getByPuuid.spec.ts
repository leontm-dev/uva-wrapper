import { describe, test, expect } from "bun:test";
import { UnofficialValorantAPI } from "../../../src";
import { Affinity } from "../../../src/types/affinity.type";
import { Platform } from "../../../src/types/platform.type";

describe("v1_AgentMasteryCategory.getByPuuid", () => {
  const v1 = new UnofficialValorantAPI(process.env.KEY || "").AgentMastery.v1;

  test("throws error on empty inputs", async () => {
    await expect(
      v1.getByPuuid(Affinity.Europe, Platform.PC, "", ""),
    ).rejects.toThrow();
  });

  test("responds with proper data", async () => {
    const result = await v1.getByPuuid(
      Affinity.Europe,
      Platform.PC,
      "5202f4ae-bfbb-5912-a012-d31d20302748",
      "ddd5a15c-4fbe-42fa-3789-11a55ca5ee04",
    );

    expect(result.data).toBeDefined();
    expect(result.status).toBeNumber();
    expect(result.data.account).toBeObject();
    expect(result.data.account.name).toBeString();
    expect(result.data.account.puuid).toBeString();
    expect(result.data.account.tag).toBeString();
    expect(result.data.mastery).toBeObject();
    expect(result.data.mastery.agent).toBeObject();
    expect(result.data.mastery.agent.id).toBeString();
    expect(result.data.mastery.agent.name).toBeDefined();
    if (result.data.mastery.agent.name) {
      expect(result.data.mastery.agent.name).toBeString();
    }
    expect(result.data.mastery.customization).toBeObject();
    expect(result.data.mastery.customization.background).toBeDefined();
    if (result.data.mastery.customization.background) {
      expect(result.data.mastery.customization.background).toBeObject();
      expect(result.data.mastery.customization.background.id).toBeString();
      expect(result.data.mastery.customization.background.name).toBeDefined();
      if (result.data.mastery.customization.background.name) {
        expect(result.data.mastery.customization.background.name).toBeString();
      }
    }
    expect(result.data.mastery.customization.border).toBeDefined();
    if (result.data.mastery.customization.border) {
      expect(result.data.mastery.customization.border).toBeObject();
      expect(result.data.mastery.customization.border.id).toBeString();
      expect(result.data.mastery.customization.border.name).toBeDefined();
      if (result.data.mastery.customization.border.name) {
        expect(result.data.mastery.customization.border.name).toBeString();
      }
    }
    expect(result.data.mastery.customization.clip).toBeDefined();
    if (result.data.mastery.customization.clip) {
      expect(result.data.mastery.customization.clip).toBeObject();
      expect(result.data.mastery.customization.clip.id).toBeString();
      expect(result.data.mastery.customization.clip.name).toBeDefined();
      if (result.data.mastery.customization.clip.name) {
        expect(result.data.mastery.customization.clip.name).toBeString();
      }
    }
    expect(result.data.mastery.customization.hype).toBeDefined();
    if (result.data.mastery.customization.hype) {
      expect(result.data.mastery.customization.hype).toBeObject();
      expect(result.data.mastery.customization.hype.id).toBeString();
      expect(result.data.mastery.customization.hype.name).toBeDefined();
      if (result.data.mastery.customization.hype.name) {
        expect(result.data.mastery.customization.hype.name).toBeString();
      }
    }
    expect(result.data.mastery.flourish).toBeObject();
    expect(result.data.mastery.flourish.long_level).toBeDefined();
    if (result.data.mastery.flourish.long_level) {
      expect(result.data.mastery.flourish.long_level).toBeNumber();
    }
    expect(result.data.mastery.flourish.short_level).toBeDefined();
    if (result.data.mastery.flourish.short_level) {
      expect(result.data.mastery.flourish.short_level).toBeNumber();
    }
    expect(result.data.mastery.modules).toBeDefined();
    if (result.data.mastery.modules) {
      expect(result.data.mastery.modules).toBeArray();
    }
    expect(result.data.mastery.tracks).toBeArray();
  });
});
