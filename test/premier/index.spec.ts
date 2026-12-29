import { describe, expect, test } from "bun:test";
import { UnofficialValorantAPI } from "../../src";
import { PremierCategory } from "../../src/premier";
import { v1_PremierCategory } from "../../src/premier/v1";

describe("PremierCategory", () => {
  const category = new UnofficialValorantAPI("").Premier;

  test("is present", () => {
    expect(category).toBeInstanceOf(PremierCategory);
  });

  test("has v1 attribute", () => {
    expect(category.v1).toBeInstanceOf(v1_PremierCategory);
  });
});
