import { v1_PremierCategory } from "./v1";
import { v2_PremierCategory } from "./v2";

export class PremierCategory {
  constructor(private readonly apiKey: string) {
    this.v1 = new v1_PremierCategory(this.apiKey);
    this.v2 = new v2_PremierCategory(this.apiKey);
  }

  v1: v1_PremierCategory;
  v2: v2_PremierCategory;
}
