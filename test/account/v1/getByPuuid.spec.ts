import { describe, expect, test } from "bun:test";

import { isError, UnofficialValorantAPI } from "../../../src";

describe("v1_AccountCategory.getByPuuid", () => {
  const v1 = new UnofficialValorantAPI(process.env.KEY || "").Account.v1;

  test("returns proper response on correct inputs", async () => {
    const response = await v1.getByPuuid(
      "5202f4ae-bfbb-5912-a012-d31d20302748",
    );

    expect(response).toBeTruthy();
    expect(isError(response)).toBeFalsy();
    if (isError(response)) return;

    expect(response.data).toBeDefined();
    expect(response.data).toBeObject();
    expect(response.data.name).toBe("LeonTM");
  });

  test("throws error on missing account", async () => {
    await expect(
      v1.getByPuuid("5202f4ae-bfbb-5912-a012-d31d2030274"),
    ).rejects.toThrow();
  });
});
