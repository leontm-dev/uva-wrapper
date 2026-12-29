import { describe, expect, test } from "bun:test";
import { UnofficialValorantAPI } from "../../src";
import { AccountCategory } from "../../src/account";

describe("AccountCategory", () => {
  const accountCategory = new UnofficialValorantAPI(process.env.KEY || "").Account;

  test("is present", () => {
    expect(accountCategory).toBeInstanceOf(AccountCategory);
  });

  test("has apiKey property", () => {
    expect(accountCategory.apiKey).toBeDefined();
  });

  test("has v1 property", () => {
    expect(accountCategory.v1).toBeDefined();
  });

  test("has v2 property", () => {
    expect(accountCategory.v2).toBeDefined();
  });
});
