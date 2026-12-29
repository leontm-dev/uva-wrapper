import type { Affinity } from "../../types/affinity.type";
import type { Platform } from "../../types/platform.type";
import { v1_getAgentMastery } from "./get";
import { v1_getAllAgentMastery } from "./getAll";
import { v1_getAllAgentMasteryByPuuid } from "./getAllByPuuid";
import { v1_getAgentMasteryByPuuid } from "./getByPuuid";

export class v1_AgentMasteryCategory {
  constructor(private readonly apiKey: string) {}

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
  async getAll(
    affinity: Affinity,
    platform: Platform,
    name: string,
    tag: string,
  ) {
    return await v1_getAllAgentMastery(
      this.apiKey,
      affinity,
      platform,
      name,
      tag,
    );
  }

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
  async getAllByPuuid(affinity: Affinity, platform: Platform, puuid: string) {
    return await v1_getAllAgentMasteryByPuuid(
      this.apiKey,
      affinity,
      platform,
      puuid,
    );
  }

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
  async get(
    affinity: Affinity,
    platform: Platform,
    name: string,
    tag: string,
    agentId: string,
  ) {
    return await v1_getAgentMastery(
      this.apiKey,
      affinity,
      platform,
      name,
      tag,
      agentId,
    );
  }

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
  async getByPuuid(
    affinity: Affinity,
    platform: Platform,
    puuid: string,
    agentId: string,
  ) {
    return await v1_getAgentMasteryByPuuid(
      this.apiKey,
      affinity,
      platform,
      puuid,
      agentId,
    );
  }
}
