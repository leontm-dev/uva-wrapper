import { describe, expect, test } from "bun:test";
import { UnofficialValorantAPI } from "../../../src";
import { v2_AccountCategory } from "../../../src/account/v2";

describe("v2_AccountCategory", () => {
  const v2 = new UnofficialValorantAPI(process.env.KEY || "").Account.v2;

  test("is defined", () => {
    expect(v2).toBeDefined();
    expect(v2).toBeInstanceOf(v2_AccountCategory);
  });

  test("has get function", () => {
    expect(v2.get).toBeDefined();
  });

  test("has getByPuuid function", () => {
    expect(v2.getByPuuid).toBeDefined();
  });
});
