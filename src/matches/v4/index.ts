import type { Affinity } from "../../types/affinity.type";
import type { Platform } from "../../types/platform.type";
import { v4_getMatchesByName } from "./getMatchesByName";
import { v4_getMatchesByPuuid } from "./getMatchesByPuuid";

export class v4_MatchesCategory {
  constructor(private readonly apiKey: string) {}

  /**
   * @link https://docs.henrikdev.xyz/api-reference/valorant/get-matches-by-name-v4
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
   * @param mode Current catalog queue ID or legacy mode name; must resolve to the same queue when queue is also supplied.
   * @param queue Validated alias of mode; current catalog queue IDs and legacy mode names are accepted.
   * @param map Map display name, matched case-insensitively.
   * @param size Positive integer result count; values above 10 are capped at 10.
   * @param start Zero-based offset; start plus capped size must fit a signed 32-bit integer.
   * @returns Match history retrieved successfully
   */
  async getByName(
    affinity: Affinity,
    platform: Platform,
    name: string,
    tag: string,
    mode?: string,
    queue?: string,
    map?: string,
    size?: number,
    start?: number,
  ) {
    return await v4_getMatchesByName(
      this.apiKey,
      affinity,
      platform,
      name,
      tag,
      mode,
      queue,
      map,
      size,
      start,
    );
  }

  /**
   * @link https://docs.henrikdev.xyz/api-reference/valorant/get-matches-by-puuid-v4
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
   * @param mode Current catalog queue ID or legacy mode name; must resolve to the same queue when queue is also supplied.
   * @param queue Validated alias of mode; current catalog queue IDs and legacy mode names are accepted.
   * @param map Map display name, matched case-insensitively.
   * @param size Positive integer result count; values above 10 are capped at 10.
   * @param start Zero-based offset; start plus capped size must fit a signed 32-bit integer.
   * @returns Match history retrieved successfully
   */
  async getByPuuid(
    affinity: Affinity,
    platform: Platform,
    puuid: string,
    mode?: string,
    queue?: string,
    map?: string,
    size?: number,
    start?: number,
  ) {
    return await v4_getMatchesByPuuid(
      this.apiKey,
      affinity,
      platform,
      puuid,
      mode,
      queue,
      map,
      size,
      start,
    );
  }
}
