import { describe, expect, test } from "bun:test";
import { UnofficialValorantAPI } from "../../src";
import { AccoladesCategory } from "../../src/accolades";
import { v1_AccoladesCategory } from "../../src/accolades/v1";

describe("AccoladesCategory", () => {
  const category = new UnofficialValorantAPI("").Accolades;

  test("is present", () => {
    expect(category).toBeInstanceOf(AccoladesCategory);
  });

  test("has v1 attribute", () => {
    expect(category.v1).toBeDefined();
    expect(category.v1).toBeInstanceOf(v1_AccoladesCategory);
  });
});
