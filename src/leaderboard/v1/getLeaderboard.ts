import { doApiRequest } from "../../lib/request-handler";
import type { Affinity } from "../../types/affinity.type";

export async function v1_getLeaderboard(
  apiKey: string,
  affinity: Affinity,
  season?: string,
  name?: string,
  tag?: string,
) {
  return await doApiRequest<v1_getLeaderboard_ResponseData[]>(
    apiKey,
    `/valorant/v1/leaderboard/${affinity}`,
    { season, name, tag },
    { method: "GET" },
  );
}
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
