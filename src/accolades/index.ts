import { v1_AccoladesCategory } from "./v1";

export class AccoladesCategory {
  constructor(private readonly apiKey: string) {
    this.v1 = new v1_AccoladesCategory(this.apiKey);
  }

  v1: v1_AccoladesCategory;
}
