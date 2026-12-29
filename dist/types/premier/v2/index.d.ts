import type { Affinity } from "../../types/affinity.type";
export declare class v2_PremierCategory {
    private readonly apiKey;
    constructor(apiKey: string);
    /**
     * @link https://docs.henrikdev.xyz/api-reference/valorant/get-live-premier-team-by-id-v2
     * @param affinity Region/affinity; case-insensitive
  Valorant affinity. Inputs are case-insensitive.
  Available options: na,
  eu,
  ap,
  kr,
  br,
  latam
     * @param teamId Team UUID
     * @returns Premier team retrieved successfully
     */
    getById(affinity: Affinity, teamId: string): Promise<import("../../types/response.type").DefaultApiResponse<import("./getLiveById").v2_getLivePremierTeamById_ResponseData>>;
    /**
     * @link https://docs.henrikdev.xyz/api-reference/valorant/get-live-premier-team-by-team-name-v2
     * @param affinity Region/affinity; case-insensitive
  Valorant affinity. Inputs are case-insensitive.
  Available options: na,
  eu,
  ap,
  kr,
  br,
  latam
     * @param teamName Premier team name
     * @param teamTag Premier team tag
     * @returns Premier team retrieved successfully
     */
    getByName(affinity: Affinity, teamName: string, teamTag: string): Promise<import("../../types/response.type").DefaultApiResponse<import("./getLiveByName").v2_getLivePremierTeamByName_ResponseData>>;
    /**
     * @link https://docs.henrikdev.xyz/api-reference/valorant/get-live-premier-team-by-player-puuid-v2?playground=open
     * @param affinity Region/affinity; case-insensitive
  Valorant affinity. Inputs are case-insensitive.
  Available options: na,
  eu,
  ap,
  kr,
  br,
  latam
     * @param puuid Player UUID
     * @returns Player's Premier team retrieved successfully
     */
    getByPuuid(affinity: Affinity, puuid: string): Promise<import("../../types/response.type").DefaultApiResponse<import("./getLiveByPuuid").v2_getLivePremierTeamByPuuid_ResponseData>>;
    /**
     * @link https://docs.henrikdev.xyz/api-reference/valorant/get-live-premier-team-by-player-riot-id-v2
     * @param affinity Region/affinity; case-insensitive
  Valorant affinity. Inputs are case-insensitive.
  Available options: na,
  eu,
  ap,
  kr,
  br,
  latam
     * @param playerName Player Riot ID name
     * @param playerTag Player Riot ID tag
     * @returns Player's Premier team retrieved successfully
     */
    getByPlayerName(affinity: Affinity, playerName: string, playerTag: string): Promise<import("../../types/response.type").DefaultApiResponse<import("./getLiveByPlayerName").v2_getLivePremierTeamByPlayerName_ResponseData>>;
}
