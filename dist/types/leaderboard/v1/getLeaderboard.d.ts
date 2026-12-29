import type { Affinity } from "../../types/affinity.type";
export declare function v1_getLeaderboard(apiKey: string, affinity: Affinity, season?: string, name?: string, tag?: string): Promise<import("../../types/response.type").DefaultApiResponse<v1_getLeaderboard_ResponseData[]>>;
export interface v1_getLeaderboard_ResponseData {
    IsAnonymized: boolean;
    IsBanned: boolean;
    PlayerCardID: string;
    TitleID: string;
    competitiveTier: number;
    gameName: string;
    leaderboardRank: number;
    numberOfWins: number;
    rankedRating: number;
    tagLine: string;
    puuid: string;
}
