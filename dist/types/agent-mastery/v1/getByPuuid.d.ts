import type { Affinity } from "../../types/affinity.type";
import type { Platform } from "../../types/platform.type";
export declare function v1_getAgentMasteryByPuuid(apiKey: string, affinity: Affinity, platform: Platform, puuid: string, agentId: string): Promise<import("../../types/response.type").DefaultApiResponse<v1_getAgentMasteryByPuuid_ResponseData>>;
export interface v1_getAgentMasteryByPuuid_ResponseData {
    account: {
        name: string;
        puuid: string;
        tag: string;
    };
    mastery: {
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
    };
}
