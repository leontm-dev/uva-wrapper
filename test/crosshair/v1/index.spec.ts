import { describe, expect, test } from "bun:test";
import { UnofficialValorantAPI } from "../../../src";
import { v1_CrosshairCategory } from "../../../src/crosshair/v1";

describe("v1_CrosshairCategory", () => {
  const v1 = new UnofficialValorantAPI(process.env.KEY || "").Crosshair.v1;

  test("is defined", () => {
    expect(v1).toBeInstanceOf(v1_CrosshairCategory);
  });

  test("has generateImage function", () => {
    expect(v1.generateImage).toBeDefined();
  });
});
