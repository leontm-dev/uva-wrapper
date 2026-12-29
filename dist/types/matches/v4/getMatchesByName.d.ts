export declare function v4_getMatchesByName(apiKey: string, affinity: string, platform: string, name: string, tag: string, mode?: string, queue?: string, map?: string, size?: number, start?: number): Promise<import("../../types/response.type").DefaultApiResponse<v4_getMatchesByName_ResponseData[]>>;
export interface v4_getMatchesByName_ResponseData {
    coaches: {
        puuid: string;
        team_id: string;
    }[];
    kills: {
        assistants: {
            name: string;
            puuid: string;
            tag: string;
            team: string;
        }[];
        killer: {
            name: string;
            puuid: string;
            tag: string;
            team: string;
        };
        location: {
            x: number;
            y: number;
        };
        player_locations: {
            location: {
                x: number;
                y: number;
            };
            player: {
                name: string;
                puuid: string;
                tag: string;
                team: string;
            };
            view_radians: number;
        }[];
        round: number;
        secondary_fire_mode: boolean;
        time_in_match_in_ms: number;
        time_in_round_in_ms: number;
        victim: {
            name: string;
            puuid: string;
            tag: string;
            team: string;
        };
        weapon: {
            id: string | null;
            name: string | null;
            type: string | null;
        };
    }[];
    metadata: {
        /**
         * Match duration in milliseconds.
         */
        game_length_in_ms: number;
        game_version: string;
        is_completed: boolean;
        map: {
            id: string;
            name: string;
        };
        match_id: string;
        party_rr_penaltys: {
            party_id: string;
            penalty: number;
        }[];
        platform: string;
        queue: {
            id: string;
            mode_type: string | null;
            name: string | null;
        };
        season: {
            id: string;
            short: string;
        };
        started_at: string;
        cluster: string | null;
        mvp: {
            name: string;
            puuid: string;
            tag: string;
            team: string;
        } | null;
        premier: unknown;
        region: string | null;
    };
    observers: {
        account_level: number;
        card_id: string;
        name: string;
        party_id: string;
        puuid: string;
        session_playtime_in_ms: number;
        tag: string;
        title_id: string;
    }[];
    players: {
        ability_casts: {
            ability1: number | null;
            ability2: number | null;
            grenade: number | null;
            ultimate: number | null;
        };
        account_level: number;
        agent: {
            id: string;
            name: string;
        };
        behavior: {
            afk_rounds: number;
            friendly_fire: {
                incoming: number;
                outgoing: number;
            };
            rounds_in_spawn: number;
        };
        customization: {
            card: string;
            title: string;
            bloomline: {
                clip_id: string;
                hype_id: string;
                level: number;
                plank_background_id: string;
            } | null;
            preferred_level_border: string | null;
        };
        economy: {
            loadout_value: {
                /**
                 * Loadout value in credits per round played by this player; zero when rounds played is zero.
                 */
                average: number;
                /**
                 * Sum of loadout values in credits across reported player rounds.
                 */
                overall: number;
            };
            spent: {
                /**
                 * Credits spent per round played by this player; zero when rounds played is zero.
                 */
                average: number;
                /**
                 * Total credits spent across reported player rounds.
                 */
                overall: number;
            };
        };
        name: string;
        party_id: string;
        platform: string;
        puuid: string;
        session_playtime_in_ms: number;
        stats: {
            assists: number;
            bodyshots: number;
            damage: {
                dealt: number;
                received: number;
            };
            deaths: number;
            headshots: number;
            kills: number;
            legshots: number;
            score: number;
        };
        tag: string;
        team_id: string;
        tier: {
            id: number;
            name: string;
        };
        drafted_ability_casts: {
            ability: {
                id: string;
                name: string | null;
            };
            casts: number;
            level: number;
            slot: string;
            branch: string | null;
        }[] | null;
        /**
         * Riot performance evaluation, separate from stats.score and raw match statistics. Null values are unavailable, not zero.
         */
        performance: {
            /**
             * Performance values, not event counts or damage totals. adjusted_deaths can be negative; no percentage scale is implied.
             */
            breakdown: {
                adjusted_deaths: number | null;
                adjusted_kills: number | null;
                assists: number | null;
                damage: number | null;
                defuses: number | null;
                plants: number | null;
                trades: number | null;
                utility_usage: number | null;
            };
            /**
             * Known grades: pass, merit, distinction. Unknown upstream grades are preserved.
             */
            ratings: {
                grade: string;
                /**
                 * Known trends: double_down, down, neutral, up, double_up. Unknown upstream trends are preserved.
                 */
                combat: {
                    damage: string;
                    death_impact: string;
                    kill_impact: string;
                    trades: string | null;
                } | null;
                /**
                 * Known trends: double_down, down, neutral, up, double_up. Unknown upstream trends are preserved.
                 */
                utility: {
                    assists: string;
                    defuses: string;
                    plants: string;
                    utility_usage: string;
                } | null;
            } | null;
            score: number | null;
        } | null;
        team_number: number | null;
    }[];
    rounds: {
        ceremony: string;
        id: number;
        result: string;
        stats: {
            ability_casts: {
                ability_1: number | null;
                ability_2: number | null;
                grenade: number | null;
                ultimate: number | null;
            };
            damage_events: {
                bodyshots: number;
                damage: number;
                headshots: number;
                legshots: number;
                player: {
                    name: string;
                    puuid: string;
                    tag: string;
                    team: string;
                };
            }[];
            economy: {
                loadout_value: number;
                remaining: number;
                armor: {
                    id: string;
                    name: string | null;
                } | null;
                weapon: {
                    id: string | null;
                    name: string | null;
                    type: string | null;
                } | null;
            };
            player: {
                name: string;
                puuid: string;
                tag: string;
                team: string;
            };
            received_penalty: boolean;
            stats: {
                bodyshots: number;
                headshots: number;
                kills: number;
                legshots: number;
                score: number;
            };
            stayed_in_spawn: boolean;
            was_afk: boolean;
        }[];
        winning_team: string;
        ceremony_player: {
            name: string;
            puuid: string;
            tag: string;
            team: string;
        } | null;
        ceremony_team: string | null;
        defuse: {
            location: {
                x: number;
                y: number;
            };
            player: {
                name: string;
                puuid: string;
                tag: string;
                team: string;
            };
            player_locations: {
                location: {
                    x: number;
                    y: number;
                };
                player: {
                    name: string;
                    puuid: string;
                    tag: string;
                    team: string;
                };
                view_radians: number;
            }[];
            round_time_in_ms: number;
        } | null;
        first_blood: {
            name: string;
            puuid: string;
            tag: string;
            team: string;
        } | null;
        plant: {
            location: {
                x: number;
                y: number;
            };
            player: {
                name: string;
                puuid: string;
                tag: string;
                team: string;
            };
            player_locations: {
                location: {
                    x: number;
                    y: number;
                };
                player: {
                    name: string;
                    puuid: string;
                    tag: string;
                    team: string;
                };
                view_radians: number;
            }[];
            round_time_in_ms: number;
            site: string;
        } | null;
        winning_team_role: string | null;
    }[];
    teams: {
        rounds: {
            lost: number;
            won: number;
        };
        team_id: string;
        won: boolean;
        health: {
            remaining: number;
            starting: number;
        } | null;
        mvp: {
            name: string;
            puuid: string;
            tag: string;
            team: string;
        } | null;
        placement: number | null;
        premier_roster: {
            customization: {
                icon: string;
                image: string;
                primary_color: string;
                secondary_color: string;
                tertiary_color: string;
            } | null;
            id: string;
            members: string[];
            name: string;
            tag: string;
        };
        team_number: number | null;
    }[];
}
