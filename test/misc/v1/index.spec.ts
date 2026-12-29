import { describe, expect, test } from "bun:test";
import { UnofficialValorantAPI } from "../../../src";
import { v1_MiscCategory } from "../../../src/misc/v1";

describe("v1_MiscCategory", () => {
  const v1 = new UnofficialValorantAPI(process.env.KEY || "").Misc.v1;

  test("is defined", () => {
    expect(v1).toBeInstanceOf(v1_MiscCategory);
  });

  test("has getContent function", () => {
    expect(v1.getContent).toBeDefined();
  });

  test("has getStatus function", () => {
    expect(v1.getStatus).toBeDefined();
  });

  test("has getQueueStatus function", () => {
    expect(v1.getQueueStatus).toBeDefined();
  });

  test("has getGameVersion function", () => {
    expect(v1.getGameVersion).toBeDefined();
  });

  test("has getWebsiteContent function", () => {
    expect(v1.getWebsiteContent).toBeDefined();
  });

  test("has getWebsiteEntryById function", () => {
    expect(v1.getWebsiteEntryById).toBeDefined();
  });

  test("has getRawRiotAPIData function", () => {
    expect(v1.getRawRiotAPIData).toBeDefined();
  });
});
