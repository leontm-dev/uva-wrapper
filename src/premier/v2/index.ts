import type { Affinity } from "../../types/affinity.type";
import { v2_getLivePremierTeamById } from "./getLiveById";
import { v2_getLivePremierTeamByName } from "./getLiveByName";
import { v2_getLivePremierTeamByPlayerName } from "./getLiveByPlayerName";
import { v2_getLivePremierTeamByPuuid } from "./getLiveByPuuid";

export class v2_PremierCategory {
  constructor(private readonly apiKey: string) {}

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
  async getById(affinity: Affinity, teamId: string) {
    return await v2_getLivePremierTeamById(this.apiKey, affinity, teamId);
  }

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
  async getByName(affinity: Affinity, teamName: string, teamTag: string) {
    return await v2_getLivePremierTeamByName(
      this.apiKey,
      affinity,
      teamName,
      teamTag,
    );
  }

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
  async getByPuuid(affinity: Affinity, puuid: string) {
    return await v2_getLivePremierTeamByPuuid(this.apiKey, affinity, puuid);
  }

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
  async getByPlayerName(
    affinity: Affinity,
    playerName: string,
    playerTag: string,
  ) {
    return await v2_getLivePremierTeamByPlayerName(
      this.apiKey,
      affinity,
      playerName,
      playerTag,
    );
  }
}
