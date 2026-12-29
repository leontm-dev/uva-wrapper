import type { Affinity } from "../../types/affinity.type";
import type { Platform } from "../../types/platform.type";
import { v1_getAccolades } from "./getAccolades";
import { v1_getAccoladesByPuuid } from "./getAccoladesByPuuid";

export class v1_AccoladesCategory {
  constructor(private readonly apiKey: string) {}

  /**
   * @link https://docs.henrikdev.xyz/api-reference/valorant/get-player-accolades-by-puuid-v1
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
   * @param puuid Player UUID
   * @returns Accolades retrieved successfully
   */
  async getByPuuid(affinity: Affinity, platform: Platform, puuid: string) {
    return await v1_getAccoladesByPuuid(this.apiKey, affinity, platform, puuid);
  }

  /**
   * @link https://docs.henrikdev.xyz/api-reference/valorant/get-player-accolades-by-name-v1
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
   * @returns Accolades retrieved successfully
   */
  async get(affinity: Affinity, platform: Platform, name: string, tag: string) {
    return await v1_getAccolades(this.apiKey, affinity, platform, name, tag);
  }
}
