import { describe, expect, test } from "bun:test";
import { isError, UnofficialValorantAPI } from "../../../src";

describe("v1_AccountCategory.get", () => {
  const v1 = new UnofficialValorantAPI(process.env.KEY || "").Account.v1;

  test("returns proper response on success", async () => {
    const response = await v1.get("LeonTM", "EUWTM", true);

    expect(response).toBeTruthy();
    expect(isError(response)).toBeFalsy();
    if (isError(response)) return;

    expect(response.data).toBeDefined();
    expect(response.data).toBeObject();
    expect(response.data.name).toBe("LeonTM");
  });

  test("throws error on missing account", async () => {
    expect(await v1.get("LeonTM", "MTWUE", true)).rejects.toThrow();
  });
});
