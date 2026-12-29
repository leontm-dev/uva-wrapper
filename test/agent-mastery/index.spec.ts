import { describe, test, expect } from "bun:test";
import { UnofficialValorantAPI } from "../../src";
import { AgentMasteryCategory } from "../../src/agent-mastery";
import { v1_AgentMasteryCategory } from "../../src/agent-mastery/v1";

describe("AgentMasteryCategory", () => {
  const category = new UnofficialValorantAPI("").AgentMastery;

  test("is present", () => {
    expect(category).toBeInstanceOf(AgentMasteryCategory);
  });

  test("has v1 attribute", () => {
    expect(category.v1).toBeInstanceOf(v1_AgentMasteryCategory);
  });
});
