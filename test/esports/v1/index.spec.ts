import { describe, expect, test } from "bun:test";
import { UnofficialValorantAPI } from "../../../src";
import { v1_EsportsCategory } from "../../../src/esports/v1";

describe("v1_EsportsCategory", () => {
  const v1 = new UnofficialValorantAPI(process.env.KEY || "").Esports.v1;

  test("is defined", () => {
    expect(v1).toBeInstanceOf(v1_EsportsCategory);
  });

  test("has getSchedule function", () => {
    expect(v1.getSchedule).toBeDefined();
  });
});
