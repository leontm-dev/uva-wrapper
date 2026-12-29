import { describe, expect, test } from "bun:test";
import { UnofficialValorantAPI } from "../../../src";
import { v1_AccountCategory } from "../../../src/account/v1";

describe("v1_AccountCategory", () => {
  const v1_accountCategory = new UnofficialValorantAPI(process.env.KEY || "").Account.v1;

  test("is defined", () => {
    expect(v1_accountCategory).toBeInstanceOf(v1_AccountCategory);
    expect(v1_AccountCategory).toBeDefined();
  });

  test("has getByPuuid function", () => {
    expect(v1_accountCategory.getByPuuid).toBeDefined();
  });

  test("has get function", () => {
    expect(v1_accountCategory.get).toBeDefined();
  });
});
