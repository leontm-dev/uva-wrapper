import type { Affinity } from "../../types/affinity.type";
import type { Platform } from "../../types/platform.type";
export declare function v1_getAccoladesByPuuid(apiKey: string, affinity: Affinity, platform: Platform, puuid: string): Promise<import("../../types/response.type").DefaultApiResponse<v1_getAccoladesByPuuid_ResponseData>>;
export interface v1_getAccoladesByPuuid_ResponseData {
    account: {
        name: string;
        puuid: string;
        tag: string;
    };
    matches: {
        players: {
            accolades: {
                id: string;
                is_act_record: boolean;
                value: number;
                /**
                     * Known Goldstar IDs documented at https://valdocs.prometheuz.me/endpoint/goldstars.
        New IDs remain available via GoldstarDefinition::id even if not listed here.
        Available options: kills,
        first_blood,
        damage_per_round,
        clutches,
        aces,
        trades,
        headshot_percentage,
        distinction,
        assists,
        top_frag,
        plants,
        mvp
                     */
                type: string | null;
            }[];
            puuid: string;
        }[];
        match_id: string | null;
        started_at: string | null;
    }[];
    summary: {
        all_time: {
            best_value: number;
            count: number;
            id: string;
            /**
               * Known Goldstar IDs documented at https://valdocs.prometheuz.me/endpoint/goldstars.
      New IDs remain available via GoldstarDefinition::id even if not listed here.
      Available options: kills,
      first_blood,
      damage_per_round,
      clutches,
      aces,
      trades,
      headshot_percentage,
      distinction,
      assists,
      top_frag,
      plants,
      mvp
               */
            type: string | null;
        }[];
        seasons: {
            accolades: {
                best_value: number;
                count: number;
                id: string;
                /**
                 * Known Goldstar IDs documented at https://valdocs.prometheuz.me/endpoint/goldstars.
        New IDs remain available via GoldstarDefinition::id even if not listed here.
        Available options: kills,
        first_blood,
        damage_per_round,
        clutches,
        aces,
        trades,
        headshot_percentage,
        distinction,
        assists,
        top_frag,
        plants,
        mvp
                 */
                type: string | null;
            }[];
            season: {
                id: string;
                short: string | null;
            };
        }[];
    } | null;
}
