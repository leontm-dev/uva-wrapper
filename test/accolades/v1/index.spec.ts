import { describe, expect, test } from "bun:test";
import { UnofficialValorantAPI } from "../../../src";
import { v1_AccoladesCategory } from "../../../src/accolades/v1";

describe("v1_AccoladesCategory", () => {
  const v1 = new UnofficialValorantAPI("").Accolades.v1;

  test("is present", () => {
    expect(v1).toBeInstanceOf(v1_AccoladesCategory);
  });

  test("has get function", () => {
    expect(v1.get).toBeDefined();
  });

  test("has getByPuuid function", () => {
    expect(v1.getByPuuid).toBeDefined();
  });
});
