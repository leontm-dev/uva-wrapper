import { describe, expect, test } from "bun:test";
import { UnofficialValorantAPI } from "../../../src";

describe("v1_EsportsCategory.getSchedule", () => {
  const v1 = new UnofficialValorantAPI(process.env.KEY || "").Esports.v1;

  test("returns the esports schedule", async () => {
    const result = await v1.getSchedule();

    expect(result.data).toBeDefined();
    expect(result.status).toBeNumber();
    expect(result.data).toBeArray();
  });

  test("throws an error for empty filters", async () => {
    await expect(v1.getSchedule("", "")).rejects.toThrow();
  });
});
