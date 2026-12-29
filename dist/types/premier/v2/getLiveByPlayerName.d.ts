import type { Affinity } from "../../types/affinity.type";
export declare function v2_getLivePremierTeamByPlayerName(apiKey: string, affinity: Affinity, name: string, tag: string): Promise<import("../../types/response.type").DefaultApiResponse<v2_getLivePremierTeamByPlayerName_ResponseData>>;
export interface v2_getLivePremierTeamByPlayerName_ResponseData {
    created_at: string;
    current_season: {
        crest: string;
        enrolled: boolean;
        has_earned_prestige: boolean;
        has_earned_promotion_for_next_season: boolean;
        id: string;
        placement: {
            conference: string;
            division: number;
            is_provisional: boolean;
            points: number;
        };
        promotion_applied: boolean;
        stats: {
            losses: number;
            matches: number;
            rounds: {
                lost: number;
                won: number;
            };
            wins: number;
        };
        name: string | null;
    };
    customization: {
        icon: string;
        image: string;
        primary: string;
        secondary: string;
        tertiary: string;
    };
    id: string;
    member: {
        joined_at: string;
        puuid: string;
        role: {
            id: number;
            name: string;
        };
    }[];
    name: string;
    seasons: {
        crest: string;
        enrolled: boolean;
        has_earned_prestige: boolean;
        has_earned_promotion_for_next_season: boolean;
        id: string;
        placement: {
            conference: string;
            division: number;
            is_provisional: boolean;
            points: number;
        };
        promotion_applied: boolean;
        stats: {
            losses: number;
            matches: number;
            rounds: {
                lost: number;
                won: number;
            };
            wins: number;
        };
        name: string | null;
    }[];
    tag: string;
}
