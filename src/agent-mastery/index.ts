import { v1_AgentMasteryCategory } from "./v1";

export class AgentMasteryCategory {
  constructor(private readonly apiKey: string) {
    this.v1 = new v1_AgentMasteryCategory(apiKey);
  }

  v1: v1_AgentMasteryCategory;
}
