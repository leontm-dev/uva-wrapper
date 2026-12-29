import type { Affinity } from "../../types/affinity.type";
import type { Platform } from "../../types/platform.type";
export declare class v1_AccoladesCategory {
    private readonly apiKey;
    constructor(apiKey: string);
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
    getByPuuid(affinity: Affinity, platform: Platform, puuid: string): Promise<import("../../types/response.type").DefaultApiResponse<import("./getAccoladesByPuuid").v1_getAccoladesByPuuid_ResponseData>>;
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
    get(affinity: Affinity, platform: Platform, name: string, tag: string): Promise<import("../../types/response.type").DefaultApiResponse<import("./getAccolades").v1_getAccolades_ResponseData>>;
}
