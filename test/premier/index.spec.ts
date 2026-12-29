import { describe, expect, test } from "bun:test";
import { UnofficialValorantAPI } from "../../src";
import { PremierCategory } from "../../src/premier";
import { v1_PremierCategory } from "../../src/premier/v1";
import { v2_PremierCategory } from "../../src/premier/v2";

describe("PremierCategory", () => {
  const category = new UnofficialValorantAPI("").Premier;

  test("is present", () => {
    expect(category).toBeInstanceOf(PremierCategory);
  });

  test("has v1 attribute", () => {
    expect(category.v1).toBeInstanceOf(v1_PremierCategory);
  });

  test("has v2 attribute", () => {
    expect(category.v2).toBeInstanceOf(v2_PremierCategory);
  });
});
