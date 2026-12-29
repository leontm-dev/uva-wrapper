export declare function v3_getMMRByName(apiKey: string, affinity: string, platform: string, name: string, tag: string): Promise<import("../../types/response.type").DefaultApiResponse<v3_getMMRByName_ResponseData>>;
export interface v3_getMMRByName_ResponseData {
    account: {
        name: string;
        puuid: string;
        tag: string;
    };
    current: {
        elo: number;
        games_needed_for_leaderboard: number;
        games_needed_for_rating: number;
        last_change: number;
        rank_protection_shields: number;
        rr: number;
        tier: {
            id: number;
            name: string;
        };
        is_at_rank_protected_tier: boolean | null;
        leaderboard_placement: {
            /**
             * Required range: x >= 0
             */
            rank: number;
            updated_at: string;
        } | null;
        rank_protection_status: string | null;
    };
    /**
     * Competitive update. Optional upstream fields are null when unavailable; tiers retain original IDs with season-aware names, and ELO is calculated from the original ID.
     */
    latest_update: {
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
    };
    ranked_state: {
        is_act_rank_badge_hidden: boolean | null;
        is_leaderboard_anonymized: boolean | null;
    };
    seasonal: {
        /**
         * Legacy tier-name mapping of upstream seasonal Rank, retained for compatibility. The upstream meaning of Rank is unverified; do not treat this as leaderboard placement.
         */
        act_rank: {
            id: number;
            name: string;
        };
        act_wins: {
            id: number;
            name: string;
        }[];
        end_rr: number;
        end_tier: {
            id: number;
            name: string;
        };
        games: number;
        games_needed_for_rating: number;
        ranking_schema: string;
        season: {
            id: string;
            short: string;
        };
        wins: number;
        wins_with_placement: number;
        leaderboard_placement: {
            /**
             * Required range: x >= 0
             */
            rank: number;
            updated_at: string;
        } | null;
        prestige: Record<string, {
            delta: number;
            total: number;
        }> | null;
    }[];
    lifetime_prestige: Record<string, {
        count: number;
    }> | null;
    peak: {
        ranking_schema: string;
        rr: number;
        season: {
            id: string;
            short: string;
        };
        tier: {
            id: number;
            name: string;
        };
    } | null;
}
