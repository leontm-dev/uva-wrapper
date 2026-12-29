import { doApiRequest } from "../../lib/request-handler";
import type { Affinity } from "../../types/affinity.type";
import type { Platform } from "../../types/platform.type";

export async function v1_getAgentMastery(
  apiKey: string,
  affinity: Affinity,
  platform: Platform,
  name: string,
  tag: string,
  agentId: string,
) {
  return await doApiRequest<v1_getAgentMastery_ResponseData>(
    apiKey,
    `/valorant/v1/agent-mastery/${affinity}/${platform}/${name}/${tag}/${agentId}`,
    {},
    { method: "GET" },
  );
}

export interface v1_getAgentMastery_ResponseData {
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
    modules:
      | {
          stat: {
            id: string;
            name: string | null;
          };
          value: number;
          id: string | null;
          name: string | null;
        }[]
      | null;
  };
}
