import { v1_PremierCategory } from "./v1";
import { v2_PremierCategory } from "./v2";
export declare class PremierCategory {
    private readonly apiKey;
    constructor(apiKey: string);
    v1: v1_PremierCategory;
    v2: v2_PremierCategory;
}
