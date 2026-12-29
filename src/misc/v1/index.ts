import type { Affinity } from "../../types/affinity.type";
import { Platform } from "../../types/platform.type";
import { v1_getContent } from "./getContent";
import { v1_getGameVersion } from "./getGameVersion";
import { v1_getQueueStatus } from "./getQueueStatus";
import { v1_getRawRiotAPIData } from "./getRawRiotAPIData";
import { v1_getStatus } from "./getStatus";
import { v1_getWebsiteContent } from "./getWebsiteContent";
import { v1_getWebsiteEntryById } from "./getWebsiteEntryById";

export class v1_MiscCategory {
  constructor(private readonly apiKey: string) {}

  /**
   * @link https://docs.henrikdev.xyz/api-reference/valorant/get-content-v1
   * @param locale Locale code (e.g., en-US, de-DE) - optional
   * @returns Content retrieved successfully
   */
  async getContent(locale?: string) {
    return await v1_getContent(this.apiKey, locale);
  }

  /**
   * @link https://docs.henrikdev.xyz/api-reference/valorant/get-status-v1
   * @param affinity Region/affinity (e.g., na, eu, ap, kr)
   * @returns Status retrieved successfully
   */
  async getStatus(affinity: Affinity) {
    return await v1_getStatus(this.apiKey, affinity);
  }

  /**
   * @link https://docs.henrikdev.xyz/api-reference/valorant/get-queue-status-v1
   * @param affinity Region/affinity (e.g., na, eu, ap, kr)
   * @returns Queue status retrieved successfully
   */
  async getQueueStatus(affinity: Affinity) {
    return await v1_getQueueStatus(this.apiKey, affinity);
  }

  /**
   * @link https://docs.henrikdev.xyz/api-reference/valorant/get-game-version-v1
   * @param affinity Region/affinity (e.g., na, eu, ap, kr)
   * @returns Version data retrieved successfully
   */
  async getGameVersion(affinity: Affinity) {
    return await v1_getGameVersion(this.apiKey, affinity);
  }

  /**
   * @link https://docs.henrikdev.xyz/api-reference/valorant/get-website-content-v1
   * @param countryCode Country code (e.g., en-us, de-de)
   * @param category Category filter (optional)
   * @returns Website content retrieved successfully
   */
  async getWebsiteContent(countryCode: string, category?: string) {
    return await v1_getWebsiteContent(this.apiKey, countryCode, category);
  }

  /**
   * @link https://docs.henrikdev.xyz/api-reference/valorant/get-website-entry-by-id-v1
   * @param dbId Database ID of the website entry
   * @param countryCode Country code (e.g., en-us, de-de)
   * @returns Website entry retrieved successfully
   */
  async getWebsiteEntryById(dbId: string, countryCode: string) {
    return await v1_getWebsiteEntryById(this.apiKey, dbId, countryCode);
  }

  /**
   * @link https://docs.henrikdev.xyz/api-reference/valorant/get-raw-riot-api-data-v1
   * @param region Valorant affinity. Inputs are case-insensitive.
   * @param type Raw Riot resource. Values are case-sensitive.
   * @param value A UUID string or a nonempty UUID array. Matchdetails fetches every array entry; all other resource types use only the first entry.
   * @param platform Public Valorant platform. Inputs are case-insensitive; individual console brands are not accepted.
   * @param queries
   * @returns Raw Riot API data retrieved successfully
   */
  async getRawRiotAPIData(
    region: Affinity,
    type: "matchdetails" | "matchhistory" | "mmr" | "competitiveupdates",
    value: string | string[],
    platform: Platform | null = Platform.PC,
    queries: string | null,
  ) {
    return await v1_getRawRiotAPIData(
      this.apiKey,
      region,
      type,
      value,
      platform,
      queries,
    );
  }
}
