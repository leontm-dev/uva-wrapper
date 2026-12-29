import type { Affinity } from "../../types/affinity.type";
import type { Platform } from "../../types/platform.type";
export declare class v1_AgentMasteryCategory {
    private readonly apiKey;
    constructor(apiKey: string);
    /**
     * @link https://docs.henrikdev.xyz/api-reference/valorant/get-all-agent-mastery-by-name-v1
     * @param affinity Region/affinity; case-insensitive
  Valorant affinity. Inputs are case-insensitive.
  Available options: na,
  eu,
  ap,
  kr,
  br,
  latam
     * @param platform Platform; case-insensitive
  Public Valorant platform. Inputs are case-insensitive; individual console brands are not accepted.
  Available options: pc,
  console
     * @param name Riot ID name
     * @param tag Riot ID tag
     * @returns Mastery retrieved successfully
     */
    getAll(affinity: Affinity, platform: Platform, name: string, tag: string): Promise<import("../../types/response.type").DefaultApiResponse<import("./getAll").v1_getAllAgentMastery_ResponseData>>;
    /**
     * @link https://docs.henrikdev.xyz/api-reference/valorant/get-all-agent-mastery-by-puuid-v1
     * @param affinity Region/affinity; case-insensitive
  Valorant affinity. Inputs are case-insensitive.
  Available options: na,
  eu,
  ap,
  kr,
  br,
  latam
     * @param platform Platform; case-insensitive
  Public Valorant platform. Inputs are case-insensitive; individual console brands are not accepted.
  Available options: pc,
  console
     * @param puuid Player UUID
     * @returns Mastery retrieved successfully
     */
    getAllByPuuid(affinity: Affinity, platform: Platform, puuid: string): Promise<import("../../types/response.type").DefaultApiResponse<import("./getAllByPuuid").v1_getAllAgentMasteryByPuuid_ResponseData>>;
    /**
     * @link https://docs.henrikdev.xyz/api-reference/valorant/get-agent-mastery-by-name-v1
     * @param affinity Region/affinity; case-insensitive
  Valorant affinity. Inputs are case-insensitive.
  Available options: na,
  eu,
  ap,
  kr,
  br,
  latam
     * @param platform Platform; case-insensitive
  Public Valorant platform. Inputs are case-insensitive; individual console brands are not accepted.
  Available options: pc,
  console
     * @param name Riot ID name
     * @param tag Riot ID tag
     * @param agentId Agent UUID
     * @returns Mastery retrieved successfully
     */
    get(affinity: Affinity, platform: Platform, name: string, tag: string, agentId: string): Promise<import("../../types/response.type").DefaultApiResponse<import("./get").v1_getAgentMastery_ResponseData>>;
    /**
     * @link https://docs.henrikdev.xyz/api-reference/valorant/get-agent-mastery-by-puuid-v1
     * @param affinity Region/affinity; case-insensitive
  Valorant affinity. Inputs are case-insensitive.
  Available options: na,
  eu,
  ap,
  kr,
  br,
  latam
     * @param platform Platform; case-insensitive
  Public Valorant platform. Inputs are case-insensitive; individual console brands are not accepted.
  Available options: pc,
  console
     * @param puuid Player UUID
     * @param agentId Mastery retrieved successfully
     * @returns Mastery retrieved successfully
     */
    getByPuuid(affinity: Affinity, platform: Platform, puuid: string, agentId: string): Promise<import("../../types/response.type").DefaultApiResponse<import("./getByPuuid").v1_getAgentMasteryByPuuid_ResponseData>>;
}
