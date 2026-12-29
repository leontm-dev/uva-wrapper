import { doApiRequest } from "../../lib/request-handler";
import type { DefaultApiResponse } from "../../types/response.type";

export async function v2_getStoredMMRHistoryByName(
  apiKey: string,
  affinity: string,
  platform: string,
  name: string,
  tag: string,
  size?: number,
) {
  return (await doApiRequest(
    apiKey,
    `/valorant/v2/stored-mmr-history/${affinity}/${platform}/${name}/${tag}`,
    { size: size?.toString() },
    { method: "GET" },
  )) as DefaultApiResponse<v2_getStoredMMRHistoryByName[]> & {
    results: {
      after: number;
      before: number;
      returned: number;
      total: number;
    };
  };
}
export interface v2_getStoredMMRHistoryByName {
  date: string;
  elo: number;
  last_change: number;
  map: {
    id: string;
    name: string;
  };
  match_id: string;
  refunded_rr: number;
  rr: number;
  season: {
    id: string;
    short: string;
  };
  tier: {
    id: number;
    name: string;
  };
  was_derank_protected: boolean;
  afk_penalty: number | null;
  competitive_movement: string | null;
  is_placement_match: boolean | null;
  /**
   * Match duration in milliseconds; null when unavailable.
   */
  match_length: number | null;
  new_map_incentive_rr_forgiven: number | null;
  queue_id: string | null;
  rr_before_update: number | null;
  rr_penalty: number | null;
  rr_performance_bonus: number | null;
  tier_before_update: {
    id: number;
    name: string;
  } | null;
  was_derank_protection_replenished: boolean | null;
}
