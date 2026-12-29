import { describe, expect, test } from "bun:test";
import { UnofficialValorantAPI } from "../../../src";

describe("v1_CrosshairCategory.generateImage", () => {
  const v1 = new UnofficialValorantAPI(process.env.KEY || "").Crosshair.v1;

  test("throws an error for an empty crosshair code", async () => {
    await expect(v1.generateImage("")).rejects.toThrow();
  });
});
