import { describe, test, expect } from "bun:test";
import { UnofficialValorantAPI } from "../../../src";
import { v1_AgentMasteryCategory } from "../../../src/agent-mastery/v1";

describe("v1_AgentMasteryCategory", () => {
  const v1 = new UnofficialValorantAPI("").AgentMastery.v1;

  test("is present", () => {
    expect(v1).toBeInstanceOf(v1_AgentMasteryCategory);
  });

  test("has get function", () => {
    expect(v1.get).toBeDefined();
  });

  test("has getByPuuid function", () => {
    expect(v1.getByPuuid).toBeDefined();
  });

  test("has getAll function", () => {
    expect(v1.getAll).toBeDefined();
  });

  test("has getAllByPuuid function", () => {
    expect(v1.getAllByPuuid).toBeDefined();
  });
});
