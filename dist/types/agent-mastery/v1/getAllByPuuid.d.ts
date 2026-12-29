import type { Affinity } from "../../types/affinity.type";
import type { Platform } from "../../types/platform.type";
export declare function v1_getAllAgentMasteryByPuuid(apiKey: string, affinity: Affinity, platform: Platform, puuid: string): Promise<import("../../types/response.type").DefaultApiResponse<v1_getAllAgentMasteryByPuuid_ResponseData>>;
export interface v1_getAllAgentMasteryByPuuid_ResponseData {
    account: {
        name: string;
        puuid: string;
        tag: string;
    };
    agents: {
        agent: {
            id: string;
            name: string | null;
        };
        customization: {
            background: {
                id: string;
                name: string | null;
            } | null;
            border: {
                id: string;
                name: string | null;
            } | null;
            clip: {
                id: string;
                name: string | null;
            } | null;
            hype: {
                id: string;
                name: string | null;
            } | null;
        };
        flourish: {
            long_level: number | null;
            short_level: number | null;
        };
        tracks: {
            id: string;
            level: number | null;
            name: string | null;
        }[];
        modules: {
            stat: {
                id: string;
                name: string | null;
            };
            value: number;
            id: string | null;
            name: string | null;
        }[] | null;
    }[];
}
