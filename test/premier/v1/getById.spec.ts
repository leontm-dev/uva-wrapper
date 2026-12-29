import { describe, expect, test } from "bun:test";
import { UnofficialValorantAPI } from "../../../src";

describe("v1_PremierCategory.getById", () => {
  const v1 = new UnofficialValorantAPI(process.env.KEY || "").Premier.v1;

  test("throws an error for an empty team ID", async () => {
    await expect(v1.getById("")).rejects.toThrow();
  });

  test("responds with proper data", async () => {
    const result = await v1.getById("aab8b725-db28-4585-9602-c320960e6e5c");

    expect(result.data).toBeDefined();
    expect(result.status).toBeNumber();
    expect(result.data.customization).toBeObject();
    expect(result.data.customization.icon).toBeString();
    expect(result.data.customization.image).toBeString();
    expect(result.data.customization.primary).toBeString();
    expect(result.data.customization.secondary).toBeString();
    expect(result.data.customization.tertiary).toBeString();
    expect(result.data.enrolled).toBeBoolean();
    expect(result.data.id).toBeString();
    expect(result.data.member).toBeArray();
    expect(result.data.name).toBeString();
    expect(result.data.placement).toBeObject();
    expect(result.data.placement.conference).toBeString();
    expect(result.data.placement.division).toBeNumber();
    expect(result.data.placement.place).toBeNumber();
    expect(result.data.placement.points).toBeNumber();
    expect(result.data.ranked).toBeBoolean();
    expect(result.data.stats).toBeObject();
    expect(result.data.stats.losses).toBeNumber();
    expect(result.data.stats.matches).toBeNumber();
    expect(result.data.stats.rounds_lost).toBeNumber();
    expect(result.data.stats.rounds_lost).toBeNumber();
    expect(result.data.stats.wins).toBeNumber();
    expect(result.data.tag).toBeString();
  });
});
