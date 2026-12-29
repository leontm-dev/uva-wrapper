import { describe, test, expect } from "bun:test";
import { UnofficialValorantAPI } from "../../../src";
import { Affinity } from "../../../src/types/affinity.type";
import { Platform } from "../../../src/types/platform.type";

describe("v1_AgentMasteryCategory.getAll", () => {
  const v1 = new UnofficialValorantAPI(process.env.KEY || "").AgentMastery.v1;

  test("throws error on empty input", async () => {
    await expect(
      v1.getAll(Affinity.Europe, Platform.PC, "", ""),
    ).rejects.toThrow();
  });

  test("responds with proper data", async () => {
    const result = await v1.getAll(
      Affinity.Europe,
      Platform.PC,
      "LeonTM",
      "EUWTM",
    );

    expect(result.data).toBeDefined();
    expect(result.status).toBeNumber();
    expect(result.data.account).toBeObject();
    expect(result.data.account.name).toBeString();
    expect(result.data.account.puuid).toBeString();
    expect(result.data.account.tag).toBeString();
    expect(result.data.agents).toBeArray();
  });
});
