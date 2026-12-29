"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/index.ts
var index_exports = {};
__export(index_exports, {
  UnofficialValorantAPI: () => UnofficialValorantAPI
});
module.exports = __toCommonJS(index_exports);

// src/constants/api.const.ts
var apiURL = "https://api.henrikdev.xyz";

// src/lib/request-handler.ts
async function doApiRequest(apiKey, url, query, init) {
  let requestUrl = apiURL;
  if (url.startsWith("/")) requestUrl += url;
  else requestUrl += `/${url}`;
  if (query && Object.entries(query).filter((e) => e[1] !== void 0).length > 0)
    requestUrl += "?";
  requestUrl += Object.entries(query || {}).filter((e) => typeof e[1] === "string").map((e) => e[0] + "=" + e[1].toString()).join("&");
  const response = await fetch(requestUrl, {
    ...init,
    headers: {
      ...init?.headers,
      Authorization: apiKey
    }
  });
  let responseBody;
  try {
    responseBody = await response.json();
  } catch (error) {
    if (!response.ok) {
      throw new Error(
        `API request failed with status ${response.status}${response.statusText ? ` ${response.statusText}` : ""}`
      );
    }
    throw error;
  }
  if (typeof responseBody === "object" && responseBody !== null && "errors" in responseBody) {
    const errors = responseBody.errors;
    const messages = Array.isArray(errors) ? errors.map((error) => {
      if (typeof error === "object" && error !== null && "message" in error && typeof error.message === "string") {
        return error.message;
      }
      return void 0;
    }).filter((message) => message !== void 0) : [];
    throw new Error(
      messages.length > 0 ? messages.join("; ") : "API returned an error response"
    );
  }
  if (!response.ok) {
    throw new Error(
      `API request failed with status ${response.status}${response.statusText ? ` ${response.statusText}` : ""}`
    );
  }
  return responseBody;
}

// src/accolades/v1/getAccolades.ts
async function v1_getAccolades(apiKey, affinity, platform, name, tag) {
  return await doApiRequest(
    apiKey,
    `/valorant/v1/accolades/${affinity}/${platform}/${name}/${tag}`,
    {},
    { method: "GET" }
  );
}

// src/accolades/v1/getAccoladesByPuuid.ts
async function v1_getAccoladesByPuuid(apiKey, affinity, platform, puuid) {
  return await doApiRequest(
    apiKey,
    `/valorant/v1//by-puuid/accolades/${affinity}/${platform}/${puuid}`
  );
}

// src/accolades/v1/index.ts
var v1_AccoladesCategory = class {
  constructor(apiKey) {
    this.apiKey = apiKey;
  }
  apiKey;
  /**
     * @link https://docs.henrikdev.xyz/api-reference/valorant/get-player-accolades-by-puuid-v1
     * @param affinity Region/affinity; case-insensitive
  Valorant affinity. Inputs are case-insensitive.
  Available options: na, 
  eu, 
  ap, 
  kr, 
  br, 
  latam 
     * @param platform Platform; case-insensitive
  Public Valorant platform. Inputs are case-insensitive; individual console brands are not accepted.
     * @param puuid Player UUID
     * @returns Accolades retrieved successfully
     */
  async getByPuuid(affinity, platform, puuid) {
    return await v1_getAccoladesByPuuid(this.apiKey, affinity, platform, puuid);
  }
  /**
     * @link https://docs.henrikdev.xyz/api-reference/valorant/get-player-accolades-by-name-v1
     * @param affinity Region/affinity; case-insensitive
  Valorant affinity. Inputs are case-insensitive.
  Available options: na, 
  eu, 
  ap, 
  kr, 
  br, 
  latam 
     * @param platform Platform; case-insensitive
  Public Valorant platform. Inputs are case-insensitive; individual console brands are not accepted.
  Available options: pc, 
  console 
     * @param name Riot ID name
     * @param tag Riot ID tag
     * @returns Accolades retrieved successfully
     */
  async get(affinity, platform, name, tag) {
    return await v1_getAccolades(this.apiKey, affinity, platform, name, tag);
  }
};

// src/accolades/index.ts
var AccoladesCategory = class {
  constructor(apiKey) {
    this.apiKey = apiKey;
    this.v1 = new v1_AccoladesCategory(this.apiKey);
  }
  apiKey;
  v1;
};

// src/account/v1/getAccount.ts
async function v1_getAccount(apiKey, name, tag, force) {
  return await doApiRequest(
    apiKey,
    `/valorant/v1/account/${name}/${tag}`,
    { force: force ? force ? "true" : "false" : void 0 },
    { method: "GET" }
  );
}

// src/account/v1/getAccountByPuuid.ts
async function v1_getAccountByPuuid(apiKey, puuid, force) {
  return doApiRequest(
    apiKey,
    `/valorant/v1/by-puuid/account/${puuid}`,
    { force: force ? force ? "true" : "false" : void 0 },
    { method: "GET" }
  );
}

// src/account/v1/index.ts
var v1_AccountCategory = class {
  constructor(apiKey) {
    this.apiKey = apiKey;
  }
  apiKey;
  /**
   * @link https://docs.henrikdev.xyz/api-reference/valorant/get-account-by-puuid-v1
   * @param puuid Player UUID
   * @param force Bypass cache and refresh (optional)
   * @returns Account data retrieved successfully
   */
  async getByPuuid(puuid, force) {
    return await v1_getAccountByPuuid(this.apiKey, puuid, force);
  }
  /**
   * @link https://docs.henrikdev.xyz/api-reference/valorant/get-account-v1
   * @param name Riot ID name
   * @param tag Riot ID tag
   * @param force Bypass cache and refresh (optional)
   * @returns Account data retrieved successfully
   */
  async get(name, tag, force) {
    return await v1_getAccount(this.apiKey, name, tag, force);
  }
};

// src/account/v2/getAccount.ts
async function v2_getAccount(apiKey, name, tag, force) {
  return await doApiRequest(
    apiKey,
    `/valorant/v2/account/${name}/${tag}`,
    { force: force ? force ? "true" : "false" : void 0 },
    { method: "GET" }
  );
}

// src/account/v2/getAccountByPuuid.ts
async function v2_getAccountByPuuid(apiKey, puuid, force) {
  return doApiRequest(
    apiKey,
    `/valorant/v2/by-puuid/account/${puuid}`,
    { force: force ? force ? "true" : "false" : void 0 },
    { method: "GET" }
  );
}

// src/account/v2/index.ts
var v2_AccountCategory = class {
  constructor(apiKey) {
    this.apiKey = apiKey;
  }
  apiKey;
  /**
   * @link https://docs.henrikdev.xyz/api-reference/valorant/get-account-v2
   * @param name Riot ID name
   * @param tag Riot ID tag
   * @param force Bypass cache and refresh (optional)
   * @returns Account data retrieved successfully
   */
  async get(name, tag, force) {
    return await v2_getAccount(this.apiKey, name, tag, force);
  }
  /**
   * @link https://docs.henrikdev.xyz/api-reference/valorant/get-account-by-puuid-v2
   * @param puuid Player UUID
   * @param force Bypass cache and refresh (optional)
   * @returns Account data retrieved successfully
   */
  async getByPuuid(puuid, force) {
    return await v2_getAccountByPuuid(this.apiKey, puuid, force);
  }
};

// src/account/index.ts
var AccountCategory = class {
  constructor(apiKey) {
    this.apiKey = apiKey;
    this.v1 = new v1_AccountCategory(this.apiKey);
    this.v2 = new v2_AccountCategory(this.apiKey);
  }
  apiKey;
  v1;
  v2;
};

// src/agent-mastery/v1/get.ts
async function v1_getAgentMastery(apiKey, affinity, platform, name, tag, agentId) {
  return await doApiRequest(
    apiKey,
    `/valorant/v1/agent-mastery/${affinity}/${platform}/${name}/${tag}/${agentId}`,
    {},
    { method: "GET" }
  );
}

// src/agent-mastery/v1/getAll.ts
async function v1_getAllAgentMastery(apiKey, affinity, platform, name, tag) {
  return await doApiRequest(
    apiKey,
    `/valorant/v1/agent-mastery/${affinity}/${platform}/${name}/${tag}`,
    {},
    { method: "GET" }
  );
}

// src/agent-mastery/v1/getAllByPuuid.ts
async function v1_getAllAgentMasteryByPuuid(apiKey, affinity, platform, puuid) {
  return await doApiRequest(
    apiKey,
    `/valorant/v1/by-puuid/agent-mastery/${affinity}/${platform}/${puuid}`,
    {},
    { method: "GET" }
  );
}

// src/agent-mastery/v1/getByPuuid.ts
async function v1_getAgentMasteryByPuuid(apiKey, affinity, platform, puuid, agentId) {
  return await doApiRequest(
    apiKey,
    `/valorant/v1/by-puuid/agent-mastery/${affinity}/${platform}/${puuid}/${agentId}`,
    {},
    { method: "GET" }
  );
}

// src/agent-mastery/v1/index.ts
var v1_AgentMasteryCategory = class {
  constructor(apiKey) {
    this.apiKey = apiKey;
  }
  apiKey;
  /**
     * @link https://docs.henrikdev.xyz/api-reference/valorant/get-all-agent-mastery-by-name-v1
     * @param affinity Region/affinity; case-insensitive
  Valorant affinity. Inputs are case-insensitive.
  Available options: na, 
  eu, 
  ap, 
  kr, 
  br, 
  latam 
     * @param platform Platform; case-insensitive
  Public Valorant platform. Inputs are case-insensitive; individual console brands are not accepted.
  Available options: pc, 
  console 
     * @param name Riot ID name
     * @param tag Riot ID tag
     * @returns Mastery retrieved successfully
     */
  async getAll(affinity, platform, name, tag) {
    return await v1_getAllAgentMastery(
      this.apiKey,
      affinity,
      platform,
      name,
      tag
    );
  }
  /**
     * @link https://docs.henrikdev.xyz/api-reference/valorant/get-all-agent-mastery-by-puuid-v1
     * @param affinity Region/affinity; case-insensitive
  Valorant affinity. Inputs are case-insensitive.
  Available options: na, 
  eu, 
  ap, 
  kr, 
  br, 
  latam 
     * @param platform Platform; case-insensitive
  Public Valorant platform. Inputs are case-insensitive; individual console brands are not accepted.
  Available options: pc, 
  console 
     * @param puuid Player UUID
     * @returns Mastery retrieved successfully
     */
  async getAllByPuuid(affinity, platform, puuid) {
    return await v1_getAllAgentMasteryByPuuid(
      this.apiKey,
      affinity,
      platform,
      puuid
    );
  }
  /**
     * @link https://docs.henrikdev.xyz/api-reference/valorant/get-agent-mastery-by-name-v1
     * @param affinity Region/affinity; case-insensitive
  Valorant affinity. Inputs are case-insensitive.
  Available options: na, 
  eu, 
  ap, 
  kr, 
  br, 
  latam 
     * @param platform Platform; case-insensitive
  Public Valorant platform. Inputs are case-insensitive; individual console brands are not accepted.
  Available options: pc, 
  console 
     * @param name Riot ID name
     * @param tag Riot ID tag
     * @param agentId Agent UUID
     * @returns Mastery retrieved successfully
     */
  async get(affinity, platform, name, tag, agentId) {
    return await v1_getAgentMastery(
      this.apiKey,
      affinity,
      platform,
      name,
      tag,
      agentId
    );
  }
  /**
     * @link https://docs.henrikdev.xyz/api-reference/valorant/get-agent-mastery-by-puuid-v1
     * @param affinity Region/affinity; case-insensitive
  Valorant affinity. Inputs are case-insensitive.
  Available options: na, 
  eu, 
  ap, 
  kr, 
  br, 
  latam 
     * @param platform Platform; case-insensitive
  Public Valorant platform. Inputs are case-insensitive; individual console brands are not accepted.
  Available options: pc, 
  console 
     * @param puuid Player UUID
     * @param agentId Mastery retrieved successfully
     * @returns Mastery retrieved successfully
     */
  async getByPuuid(affinity, platform, puuid, agentId) {
    return await v1_getAgentMasteryByPuuid(
      this.apiKey,
      affinity,
      platform,
      puuid,
      agentId
    );
  }
};

// src/agent-mastery/index.ts
var AgentMasteryCategory = class {
  constructor(apiKey) {
    this.apiKey = apiKey;
    this.v1 = new v1_AgentMasteryCategory(apiKey);
  }
  apiKey;
  v1;
};

// src/crosshair/v1/generateCrosshairImage.ts
async function v1_generateCrosshairImage(apiKey, id) {
  return await doApiRequest(
    apiKey,
    "/valorant/v1/crosshair/generate",
    { id },
    { method: "GET" }
  );
}

// src/crosshair/v1/index.ts
var v1_CrosshairCategory = class {
  constructor(apiKey) {
    this.apiKey = apiKey;
  }
  apiKey;
  /**
   * @link https://docs.henrikdev.xyz/api-reference/valorant/generate-crosshair-image-v1
   * @param id Crosshair code
   * @returns Crosshair image generated successfully
   */
  async generateImage(id) {
    return await v1_generateCrosshairImage(this.apiKey, id);
  }
};

// src/crosshair/index.ts
var CrosshairCategory = class {
  constructor(apiKey) {
    this.apiKey = apiKey;
    this.v1 = new v1_CrosshairCategory(this.apiKey);
  }
  apiKey;
  v1;
};

// src/esports/v1/getEsportsSchedule.ts
async function v1_getEsportsSchedule(apiKey, region, league) {
  return await doApiRequest(
    apiKey,
    "/valorant/v1/esports/schedule",
    { region, league },
    { method: "GET" }
  );
}

// src/esports/v1/index.ts
var v1_EsportsCategory = class {
  constructor(apiKey) {
    this.apiKey = apiKey;
  }
  apiKey;
  /**
   * @link https://docs.henrikdev.xyz/api-reference/valorant/get-esports-schedule-v1
   * @param region
   * @param league
   * @returns Esports schedule retrieved successfully
   */
  async getSchedule(region, league) {
    return await v1_getEsportsSchedule(this.apiKey, region, league);
  }
};

// src/esports/index.ts
var EsportsCategory = class {
  constructor(apiKey) {
    this.apiKey = apiKey;
    this.v1 = new v1_EsportsCategory(this.apiKey);
  }
  apiKey;
  v1;
};

// src/leaderboard/v1/getLeaderboard.ts
async function v1_getLeaderboard(apiKey, affinity, season, name, tag) {
  return await doApiRequest(
    apiKey,
    `/valorant/v1/leaderboard/${affinity}`,
    { season, name, tag },
    { method: "GET" }
  );
}

// src/leaderboard/v1/index.ts
var v1_LeaderboardCategory = class {
  constructor(apiKey) {
    this.apiKey = apiKey;
  }
  apiKey;
  /**
   * @link https://docs.henrikdev.xyz/api-reference/valorant/get-leaderboard-v1
   * @param affinity Region/affinity (e.g., na, eu, ap, kr)
   * @param season Season ID (optional)
   * @param name Player name to search for (optional)
   * @param tag Player tag to search for (optional)
   * @returns Leaderboard retrieved successfully
   */
  async get(affinity, season, name, tag) {
    return await v1_getLeaderboard(this.apiKey, affinity, season, name, tag);
  }
};

// src/leaderboard/v2/getLeaderboard.ts
async function v2_getLeaderboard(apiKey, affinity, season, name, tag, puuid) {
  return await doApiRequest(
    apiKey,
    `/valorant/v2/leaderboard/${affinity}`,
    { season, name, tag, puuid },
    { method: "GET" }
  );
}

// src/leaderboard/v2/index.ts
var v2_LeaderboardCategory = class {
  constructor(apiKey) {
    this.apiKey = apiKey;
  }
  apiKey;
  /**
   * @link https://docs.henrikdev.xyz/api-reference/valorant/get-leaderboard-v2
   * @param affinity Region/affinity (e.g., na, eu, ap, kr)
   * @param season Season ID (optional)
   * @param name Player name to search for (optional)
   * @param tag Player tag to search for (optional)
   * @param puuid Player UUID to search for (optional)
   * @returns Leaderboard retrieved successfully
   */
  async get(affinity, season, name, tag, puuid) {
    return await v2_getLeaderboard(
      this.apiKey,
      affinity,
      season,
      name,
      tag,
      puuid
    );
  }
};

// src/leaderboard/v3/getLeaderboard.ts
async function v3_getLeaderboard(apiKey, affinity, platform, season, size, page, name, tag) {
  return await doApiRequest(
    apiKey,
    `/valorant/v3/leaderboard/${affinity}/${platform}`,
    { season, size: size?.toString(), page: page?.toString(), name, tag },
    { method: "GET" }
  );
}

// src/leaderboard/v3/index.ts
var v3_LeaderboardCategory = class {
  constructor(apiKey) {
    this.apiKey = apiKey;
  }
  apiKey;
  /**
   * @link https://docs.henrikdev.xyz/api-reference/valorant/get-leaderboard-v3
   * @param affinity Region/affinity (e.g., na, eu, ap, kr)
   * @param platform Platform (pc, console)
   * @param season Season ID (optional)
   * @param size Number of results per page (optional)
   * @param page Page number (optional)
   * @param name Player name to search for (optional)
   * @param tag Player tag to search for (optional)
   * @returns Leaderboard retrieved successfully
   */
  async get(affinity, platform, season, size, page, name, tag) {
    return await v3_getLeaderboard(
      this.apiKey,
      affinity,
      platform,
      season,
      size,
      page,
      name,
      tag
    );
  }
};

// src/leaderboard/index.ts
var LeaderboardCategory = class {
  constructor(apiKey) {
    this.apiKey = apiKey;
    this.v1 = new v1_LeaderboardCategory(this.apiKey);
    this.v2 = new v2_LeaderboardCategory(this.apiKey);
    this.v3 = new v3_LeaderboardCategory(this.apiKey);
  }
  apiKey;
  v1;
  v2;
  v3;
};

// src/match-details/v2/getMatchDetails.ts
async function v2_getMatchDetails(apiKey, matchId) {
  return await doApiRequest(
    apiKey,
    `/valorant/v2/match/${matchId}`,
    {},
    { method: "GET" }
  );
}

// src/match-details/v2/index.ts
var v2_MatchDetailsCategory = class {
  constructor(apiKey) {
    this.apiKey = apiKey;
  }
  apiKey;
  /**
   * @link https://docs.henrikdev.xyz/api-reference/valorant/get-match-details-v2
   * @param matchId Match UUID
   * @returns Match details retrieved successfully
   */
  async get(matchId) {
    return await v2_getMatchDetails(this.apiKey, matchId);
  }
};

// src/match-details/v4/getMatchDetails.ts
async function v4_getMatchDetails(apiKey, affinity, matchId) {
  return await doApiRequest(
    apiKey,
    `/valorant/v4/match/${affinity}/${matchId}`,
    {},
    { method: "GET" }
  );
}

// src/match-details/v4/index.ts
var v4_MatchDetailsCategory = class {
  constructor(apiKey) {
    this.apiKey = apiKey;
  }
  apiKey;
  /**
   * @link https://docs.henrikdev.xyz/api-reference/valorant/get-match-details-v4
   * @param affinity Region/affinity (e.g., na, eu, ap, kr)
   * @param matchId Match UUID
   * @returns Match details retrieved successfully
   */
  async get(affinity, matchId) {
    return await v4_getMatchDetails(this.apiKey, affinity, matchId);
  }
};

// src/match-details/index.ts
var MatchDetailsCategory = class {
  constructor(apiKey) {
    this.apiKey = apiKey;
    this.v2 = new v2_MatchDetailsCategory(this.apiKey);
    this.v4 = new v4_MatchDetailsCategory(this.apiKey);
  }
  apiKey;
  v2;
  v4;
};

// src/matches/v3/getMatchesByName.ts
async function v3_getMatchesByName(apiKey, affinity, name, tag, mode, map, size) {
  return await doApiRequest(
    apiKey,
    `/valorant/v3/matches/${affinity}/${name}/${tag}`,
    {
      mode,
      map,
      size: size?.toString()
    },
    { method: "GET" }
  );
}

// src/matches/v3/getMatchesByPuuid.ts
async function v3_getMatchesByPuuid(apiKey, affinity, puuid, mode, map, size) {
  return await doApiRequest(
    apiKey,
    `/valorant/v3/by-puuid/matches/${affinity}/${puuid}`,
    {
      mode,
      map,
      size: size?.toString()
    },
    { method: "GET" }
  );
}

// src/matches/v3/index.ts
var v3_MatchesCategory = class {
  constructor(apiKey) {
    this.apiKey = apiKey;
  }
  apiKey;
  /**
   * @link https://docs.henrikdev.xyz/api-reference/valorant/get-matches-by-name-v3
   * @param affinity Region/affinity (e.g., na, eu, ap, kr)
   * @param name Riot ID name
   * @param tag Riot ID tag
   * @param mode Game mode filter (optional)
   * @param map Map filter (optional)
   * @param size Number of results (optional)
   * @returns Match history retrieved successfully
   */
  async getByName(affinity, name, tag, mode, map, size) {
    return await v3_getMatchesByName(
      this.apiKey,
      affinity,
      name,
      tag,
      mode,
      map,
      size
    );
  }
  /**
   * @link https://docs.henrikdev.xyz/api-reference/valorant/get-matches-by-puuid-v3
   * @param affinity Region/affinity (e.g., na, eu, ap, kr)
   * @param puuid Player UUID
   * @param mode Game mode filter (optional)
   * @param map Map filter (optional)
   * @param size Number of results (optional)
   * @returns Match history retrieved successfully
   */
  async getByPuuid(affinity, puuid, mode, map, size) {
    return await v3_getMatchesByPuuid(
      this.apiKey,
      affinity,
      puuid,
      mode,
      map,
      size
    );
  }
};

// src/matches/v4/getMatchesByName.ts
async function v4_getMatchesByName(apiKey, affinity, platform, name, tag, mode, queue, map, size, start) {
  return await doApiRequest(
    apiKey,
    `/valorant/v4/matches/${affinity}/${platform}/${name}/${tag}`,
    {
      mode,
      queue,
      map,
      size: size?.toString(),
      start: start?.toString()
    },
    { method: "GET" }
  );
}

// src/matches/v4/getMatchesByPuuid.ts
async function v4_getMatchesByPuuid(apiKey, affinity, platform, puuid, mode, queue, map, size, start) {
  return await doApiRequest(
    apiKey,
    `/valorant/v4/by-puuid/matches/${affinity}/${platform}/${puuid}`,
    {
      mode,
      queue,
      map,
      size: size?.toString(),
      start: start?.toString()
    },
    { method: "GET" }
  );
}

// src/matches/v4/index.ts
var v4_MatchesCategory = class {
  constructor(apiKey) {
    this.apiKey = apiKey;
  }
  apiKey;
  /**
     * @link https://docs.henrikdev.xyz/api-reference/valorant/get-matches-by-name-v4
     * @param affinity Region/affinity; case-insensitive
  Valorant affinity. Inputs are case-insensitive.
  Available options: na, 
  eu, 
  ap, 
  kr, 
  br, 
  latam 
     * @param platform Platform; case-insensitive
  Public Valorant platform. Inputs are case-insensitive; individual console brands are not accepted.
  Available options: pc, 
  console 
     * @param name Riot ID name
     * @param tag Riot ID tag
     * @param mode Current catalog queue ID or legacy mode name; must resolve to the same queue when queue is also supplied.
     * @param queue Validated alias of mode; current catalog queue IDs and legacy mode names are accepted.
     * @param map Map display name, matched case-insensitively.
     * @param size Positive integer result count; values above 10 are capped at 10.
     * @param start Zero-based offset; start plus capped size must fit a signed 32-bit integer.
     * @returns Match history retrieved successfully
     */
  async getByName(affinity, platform, name, tag, mode, queue, map, size, start) {
    return await v4_getMatchesByName(
      this.apiKey,
      affinity,
      platform,
      name,
      tag,
      mode,
      queue,
      map,
      size,
      start
    );
  }
  /**
     * @link https://docs.henrikdev.xyz/api-reference/valorant/get-matches-by-puuid-v4
     * @param affinity Region/affinity; case-insensitive
  Valorant affinity. Inputs are case-insensitive.
  Available options: na, 
  eu, 
  ap, 
  kr, 
  br, 
  latam 
     * @param platform Platform; case-insensitive
  Public Valorant platform. Inputs are case-insensitive; individual console brands are not accepted.
  Available options: pc, 
  console 
     * @param puuid Player UUID
     * @param mode Current catalog queue ID or legacy mode name; must resolve to the same queue when queue is also supplied.
     * @param queue Validated alias of mode; current catalog queue IDs and legacy mode names are accepted.
     * @param map Map display name, matched case-insensitively.
     * @param size Positive integer result count; values above 10 are capped at 10.
     * @param start Zero-based offset; start plus capped size must fit a signed 32-bit integer.
     * @returns Match history retrieved successfully
     */
  async getByPuuid(affinity, platform, puuid, mode, queue, map, size, start) {
    return await v4_getMatchesByPuuid(
      this.apiKey,
      affinity,
      platform,
      puuid,
      mode,
      queue,
      map,
      size,
      start
    );
  }
};

// src/matches/index.ts
var MatchesCategory = class {
  constructor(apiKey) {
    this.apiKey = apiKey;
    this.v3 = new v3_MatchesCategory(this.apiKey);
    this.v4 = new v4_MatchesCategory(this.apiKey);
  }
  apiKey;
  v3;
  v4;
};

// src/misc/v1/getContent.ts
async function v1_getContent(apiKey, locale) {
  return await doApiRequest(
    apiKey,
    "/valorant/v1/content",
    { locale },
    { method: "GET" }
  );
}

// src/misc/v1/getGameVersion.ts
async function v1_getGameVersion(apiKey, affinity) {
  return await doApiRequest(
    apiKey,
    `/valorant/v1/version/${affinity}`,
    {},
    { method: "GET" }
  );
}

// src/misc/v1/getQueueStatus.ts
async function v1_getQueueStatus(apiKey, affinity) {
  return await doApiRequest(
    apiKey,
    `/valorant/v1/queue-status/${affinity}`,
    {},
    { method: "GET" }
  );
}

// src/misc/v1/getRawRiotAPIData.ts
async function v1_getRawRiotAPIData(apiKey, region, type, value, platform, queries) {
  return await doApiRequest(
    apiKey,
    "/valorant/v1/raw",
    {},
    {
      method: "POST",
      body: JSON.stringify({ region, type, value, platform, queries })
    }
  );
}

// src/misc/v1/getStatus.ts
async function v1_getStatus(apiKey, affinity) {
  return await doApiRequest(
    apiKey,
    `/valorant/v1/status/${affinity}`,
    {},
    { method: "GET" }
  );
}

// src/misc/v1/getWebsiteContent.ts
async function v1_getWebsiteContent(apiKey, countryCode, category) {
  return await doApiRequest(
    apiKey,
    `/valorant/v1/website/${countryCode}`,
    { category },
    { method: "GET" }
  );
}

// src/misc/v1/getWebsiteEntryById.ts
async function v1_getWebsiteEntryById(apiKey, dbId, countryCode) {
  return await doApiRequest(
    apiKey,
    `/valorant/v1/website/${countryCode}/${dbId}`,
    {},
    { method: "GET" }
  );
}

// src/misc/v1/index.ts
var v1_MiscCategory = class {
  constructor(apiKey) {
    this.apiKey = apiKey;
  }
  apiKey;
  /**
   * @link https://docs.henrikdev.xyz/api-reference/valorant/get-content-v1
   * @param locale Locale code (e.g., en-US, de-DE) - optional
   * @returns Content retrieved successfully
   */
  async getContent(locale) {
    return await v1_getContent(this.apiKey, locale);
  }
  /**
   * @link https://docs.henrikdev.xyz/api-reference/valorant/get-status-v1
   * @param affinity Region/affinity (e.g., na, eu, ap, kr)
   * @returns Status retrieved successfully
   */
  async getStatus(affinity) {
    return await v1_getStatus(this.apiKey, affinity);
  }
  /**
   * @link https://docs.henrikdev.xyz/api-reference/valorant/get-queue-status-v1
   * @param affinity Region/affinity (e.g., na, eu, ap, kr)
   * @returns Queue status retrieved successfully
   */
  async getQueueStatus(affinity) {
    return await v1_getQueueStatus(this.apiKey, affinity);
  }
  /**
   * @link https://docs.henrikdev.xyz/api-reference/valorant/get-game-version-v1
   * @param affinity Region/affinity (e.g., na, eu, ap, kr)
   * @returns Version data retrieved successfully
   */
  async getGameVersion(affinity) {
    return await v1_getGameVersion(this.apiKey, affinity);
  }
  /**
   * @link https://docs.henrikdev.xyz/api-reference/valorant/get-website-content-v1
   * @param countryCode Country code (e.g., en-us, de-de)
   * @param category Category filter (optional)
   * @returns Website content retrieved successfully
   */
  async getWebsiteContent(countryCode, category) {
    return await v1_getWebsiteContent(this.apiKey, countryCode, category);
  }
  /**
   * @link https://docs.henrikdev.xyz/api-reference/valorant/get-website-entry-by-id-v1
   * @param dbId Database ID of the website entry
   * @param countryCode Country code (e.g., en-us, de-de)
   * @returns Website entry retrieved successfully
   */
  async getWebsiteEntryById(dbId, countryCode) {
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
  async getRawRiotAPIData(region, type, value, platform = "pc" /* PC */, queries) {
    return await v1_getRawRiotAPIData(
      this.apiKey,
      region,
      type,
      value,
      platform,
      queries
    );
  }
};

// src/misc/index.ts
var MiscCategory = class {
  constructor(apiKey) {
    this.apiKey = apiKey;
    this.v1 = new v1_MiscCategory(this.apiKey);
  }
  apiKey;
  v1;
};

// src/mmr/v1/getMMRByName.ts
async function v1_getMMRByName(apiKey, affinity, name, tag) {
  return await doApiRequest(
    apiKey,
    `/valorant/v1/mmr/${affinity}/${name}/${tag}`,
    {},
    { method: "GET" }
  );
}

// src/mmr/v1/getMMRByPuuid.ts
async function v1_getMMRByPuuid(apiKey, affinity, puuid) {
  return await doApiRequest(
    apiKey,
    `/valorant/v1/by-puuid/mmr/${affinity}/${puuid}`,
    {},
    { method: "GET" }
  );
}

// src/mmr/v1/index.ts
var v1_MMRCategory = class {
  constructor(apiKey) {
    this.apiKey = apiKey;
  }
  apiKey;
  /**
   * @link https://docs.henrikdev.xyz/api-reference/valorant/get-mmr-by-name-v1
   * @param affinity Region/affinity (e.g., na, eu, ap, kr)
   * @param name Riot ID name
   * @param tag Riot ID tag
   * @returns MMR data retrieved successfully
   */
  async getByName(affinity, name, tag) {
    return await v1_getMMRByName(this.apiKey, affinity, name, tag);
  }
  /**
   * @link https://docs.henrikdev.xyz/api-reference/valorant/get-mmr-by-puuid-v1
   * @param affinity Region/affinity (e.g., na, eu, ap, kr)
   * @param puuid Player UUID
   * @returns MMR data retrieved successfully
   */
  async getByPuuid(affinity, puuid) {
    return await v1_getMMRByPuuid(this.apiKey, affinity, puuid);
  }
};

// src/mmr/v2/getMMRByName.ts
async function v2_getMMRByName(apiKey, affinity, name, tag) {
  return await doApiRequest(
    apiKey,
    `/valorant/v2/mmr/${affinity}/${name}/${tag}`,
    {},
    { method: "GET" }
  );
}

// src/mmr/v2/getMMRByPuuid.ts
async function v2_getMMRByPuuid(apiKey, affinity, puuid) {
  return await doApiRequest(
    apiKey,
    `/valorant/v2/by-puuid/mmr/${affinity}/${puuid}`,
    {},
    { method: "GET" }
  );
}

// src/mmr/v2/index.ts
var v2_MMRCategory = class {
  constructor(apiKey) {
    this.apiKey = apiKey;
  }
  apiKey;
  /**
   * @link https://docs.henrikdev.xyz/api-reference/valorant/get-mmr-by-name-v2
   * @param affinity Region/affinity (e.g., na, eu, ap, kr)
   * @param name Riot ID name
   * @param tag Riot ID tag
   * @returns MMR data retrieved successfully
   */
  async getByName(affinity, name, tag) {
    return await v2_getMMRByName(this.apiKey, affinity, name, tag);
  }
  /**
   * @link https://docs.henrikdev.xyz/api-reference/valorant/get-mmr-by-puuid-v2
   * @param affinity Region/affinity (e.g., na, eu, ap, kr)
   * @param puuid Player UUID
   * @returns MMR data retrieved successfully
   */
  async getByPuuid(affinity, puuid) {
    return await v2_getMMRByPuuid(this.apiKey, affinity, puuid);
  }
};

// src/mmr/v3/getMMRByName.ts
async function v3_getMMRByName(apiKey, affinity, platform, name, tag) {
  return await doApiRequest(
    apiKey,
    `/valorant/v3/mmr/${affinity}/${platform}/${name}/${tag}`,
    {},
    { method: "GET" }
  );
}

// src/mmr/v3/getMMRByPuuid.ts
async function v3_getMMRByPuuid(apiKey, affinity, platform, puuid) {
  return await doApiRequest(
    apiKey,
    `/valorant/v3/by-puuid/mmr/${affinity}/${platform}/${puuid}`,
    {},
    { method: "GET" }
  );
}

// src/mmr/v3/index.ts
var v3_MMRCategory = class {
  constructor(apiKey) {
    this.apiKey = apiKey;
  }
  apiKey;
  /**
   * @link https://docs.henrikdev.xyz/api-reference/valorant/get-mmr-by-name-v3
   * @param affinity Region/affinity (e.g., na, eu, ap, kr)
   * @param platform Platform (pc, console)
   * @param name Riot ID name
   * @param tag Riot ID tag
   * @returns MMR data retrieved successfully
   */
  async getByName(affinity, platform, name, tag) {
    return await v3_getMMRByName(this.apiKey, affinity, platform, name, tag);
  }
  /**
   * @link https://docs.henrikdev.xyz/api-reference/valorant/get-mmr-by-puuid-v3
   * @param affinity Region/affinity (e.g., na, eu, ap, kr)
   * @param platform Platform (pc, console)
   * @param puuid Player UUID
   * @returns MMR data retrieved successfully
   */
  async getByPuuid(affinity, platform, puuid) {
    return await v3_getMMRByPuuid(this.apiKey, affinity, platform, puuid);
  }
};

// src/mmr/index.ts
var MMRCategory = class {
  constructor(apiKey) {
    this.apiKey = apiKey;
    this.v1 = new v1_MMRCategory(this.apiKey);
    this.v2 = new v2_MMRCategory(this.apiKey);
    this.v3 = new v3_MMRCategory(this.apiKey);
  }
  apiKey;
  v1;
  v2;
  v3;
};

// src/mmr-history/v1/getMMRHistoryByName.ts
async function v1_getMMRHistoryByName(apiKey, affinity, name, tag) {
  return await doApiRequest(
    apiKey,
    `/valorant/v1/mmr-history/${affinity}/${name}/${tag}`,
    {},
    { method: "GET" }
  );
}

// src/mmr-history/v1/getMMRHistoryByPuuid.ts
async function v1_getMMRHistoryByPuuid(apiKey, affinity, puuid) {
  return await doApiRequest(
    apiKey,
    `/valorant/v1/by-puuid/mmr-history/${affinity}/${puuid}`,
    {},
    { method: "GET" }
  );
}

// src/mmr-history/v1/index.ts
var v1_MMRHistoryCategory = class {
  constructor(apiKey) {
    this.apiKey = apiKey;
  }
  apiKey;
  /**
   * @link https://docs.henrikdev.xyz/api-reference/valorant/get-mmr-history-by-name-v1
   * @param affinity Region/affinity (e.g., na, eu, ap, kr)
   * @param name Riot ID name
   * @param tag Riot ID tag
   * @returns MMR history retrieved successfully
   */
  async getByName(affinity, name, tag) {
    return await v1_getMMRHistoryByName(this.apiKey, affinity, name, tag);
  }
  /**
   * @link https://docs.henrikdev.xyz/api-reference/valorant/get-mmr-history-by-puuid-v1
   * @param affinity Region/affinity (e.g., na, eu, ap, kr)
   * @param puuid Player UUID
   * @returns MMR history retrieved successfully
   */
  async getByPuuid(affinity, puuid) {
    return await v1_getMMRHistoryByPuuid(this.apiKey, affinity, puuid);
  }
};

// src/mmr-history/v2/getMMRHistoryByName.ts
async function v2_getMMRHistoryByName(apiKey, affinity, platform, name, tag) {
  return await doApiRequest(
    apiKey,
    `/valorant/v2/mmr-history/${affinity}/${platform}/${name}/${tag}`,
    {},
    { method: "GET" }
  );
}

// src/mmr-history/v2/getMMRHistoryByPuuid.ts
async function v2_getMMRHistoryByPuuid(apiKey, affinity, platform, puuid) {
  return await doApiRequest(
    apiKey,
    `/valorant/v2/by-puuid/mmr-history/${affinity}/${platform}/${puuid}`,
    {},
    { method: "GET" }
  );
}

// src/mmr-history/v2/index.ts
var v2_MMRHistoryCategory = class {
  constructor(apiKey) {
    this.apiKey = apiKey;
  }
  apiKey;
  /**
   * @link https://docs.henrikdev.xyz/api-reference/valorant/get-mmr-history-by-name-v2
   * @param affinity Region/affinity (e.g., na, eu, ap, kr)
   * @param platform Platform (pc, console)
   * @param name Riot ID name
   * @param tag Riot ID tag
   * @returns MMR history retrieved successfully
   */
  async getByName(affinity, platform, name, tag) {
    return await v2_getMMRHistoryByName(
      this.apiKey,
      affinity,
      platform,
      name,
      tag
    );
  }
  /**
   * @link https://docs.henrikdev.xyz/api-reference/valorant/get-mmr-history-by-puuid-v2
   * @param affinity Region/affinity (e.g., na, eu, ap, kr)
   * @param platform Platform (pc, console)
   * @param puuid Player UUID
   * @returns MMR history retrieved successfully
   */
  async getByPuuid(affinity, platform, puuid) {
    return await v2_getMMRHistoryByPuuid(
      this.apiKey,
      affinity,
      platform,
      puuid
    );
  }
};

// src/mmr-history/index.ts
var MMRHistoryCategory = class {
  constructor(apiKey) {
    this.apiKey = apiKey;
    this.v1 = new v1_MMRHistoryCategory(this.apiKey);
    this.v2 = new v2_MMRHistoryCategory(this.apiKey);
  }
  apiKey;
  v1;
  v2;
};

// src/premier/v1/getPremierTeamById.ts
async function v1_getPremierTeamById(apiKey, id, season, affinity) {
  return await doApiRequest(
    apiKey,
    `/valorant/v1/premier/${id}`,
    { season, affinity },
    { method: "GET" }
  );
}

// src/premier/v1/getPremierTeamByName.ts
async function v1_getPremierTeamByName(apiKey, name, tag, season, affinity) {
  return await doApiRequest(
    apiKey,
    `/valorant/v1/premier/${name}/${tag}`,
    { season, affinity },
    { method: "GET" }
  );
}

// src/premier/v1/searchPremierTeams.ts
async function v1_searchPremierTeams(apiKey, name, tag, id, season) {
  return await doApiRequest(
    apiKey,
    "/valorant/v1/premier/search",
    { name, tag, id, season },
    { method: "GET" }
  );
}

// src/premier/v1/index.ts
var v1_PremierCategory = class {
  constructor(apiKey) {
    this.apiKey = apiKey;
  }
  apiKey;
  /**
   * @link https://docs.henrikdev.xyz/api-reference/valorant/search-premier-teams-v1
   * @param name Team name to search for (optional)
   * @param tag Team tag to search for (optional)
   * @param id Team UUID to search for (optional)
   * @param season Premier season id (optional)
   * @returns Premier team search results retrieved successfully
   */
  async search(name, tag, id, season) {
    return await v1_searchPremierTeams(this.apiKey, name, tag, id, season);
  }
  /**
   * @link https://docs.henrikdev.xyz/api-reference/valorant/get-premier-team-by-id-v1
   * @param id Team UUID
   * @param season Premier season id (optional)
   * @param affinity Region/affinity for fallback resolution (optional)
   * @returns Premier team data retrieved successfully
   */
  async getById(id, season, affinity) {
    return await v1_getPremierTeamById(this.apiKey, id, season, affinity);
  }
  /**
   * @link https://docs.henrikdev.xyz/api-reference/valorant/get-premier-team-by-name-v1
   * @param name Team name
   * @param tag Team tag
   * @param season Premier season id (optional)
   * @param affinity Region/affinity for fallback resolution (optional)
   * @returns Premier team data retrieved successfully
   */
  async getByName(name, tag, season, affinity) {
    return await v1_getPremierTeamByName(
      this.apiKey,
      name,
      tag,
      season,
      affinity
    );
  }
};

// src/premier/v2/getLiveById.ts
async function v2_getLivePremierTeamById(apiKey, affinity, id) {
  return await doApiRequest(
    apiKey,
    `/valorant/v2/premier/teams/${affinity}/${id}`,
    {},
    { method: "GET" }
  );
}

// src/premier/v2/getLiveByName.ts
async function v2_getLivePremierTeamByName(apiKey, affinity, name, tag) {
  return await doApiRequest(
    apiKey,
    `/valorant/v2/premier/teams/${affinity}/${name}/${tag}`,
    {},
    { method: "GET" }
  );
}

// src/premier/v2/getLiveByPlayerName.ts
async function v2_getLivePremierTeamByPlayerName(apiKey, affinity, name, tag) {
  return await doApiRequest(
    apiKey,
    `/valorant/v2/premier/players/${affinity}/${name}/${tag}`,
    {},
    { method: "GET" }
  );
}

// src/premier/v2/getLiveByPuuid.ts
async function v2_getLivePremierTeamByPuuid(apiKey, affinity, puuid) {
  return await doApiRequest(
    apiKey,
    `/valorant/v2/premier/players/${affinity}/${puuid}`,
    {},
    { method: "GET" }
  );
}

// src/premier/v2/index.ts
var v2_PremierCategory = class {
  constructor(apiKey) {
    this.apiKey = apiKey;
  }
  apiKey;
  /**
     * @link https://docs.henrikdev.xyz/api-reference/valorant/get-live-premier-team-by-id-v2
     * @param affinity Region/affinity; case-insensitive
  Valorant affinity. Inputs are case-insensitive.
  Available options: na, 
  eu, 
  ap, 
  kr, 
  br, 
  latam 
     * @param teamId Team UUID
     * @returns Premier team retrieved successfully
     */
  async getById(affinity, teamId) {
    return await v2_getLivePremierTeamById(this.apiKey, affinity, teamId);
  }
  /**
     * @link https://docs.henrikdev.xyz/api-reference/valorant/get-live-premier-team-by-team-name-v2
     * @param affinity Region/affinity; case-insensitive
  Valorant affinity. Inputs are case-insensitive.
  Available options: na, 
  eu, 
  ap, 
  kr, 
  br, 
  latam 
     * @param teamName Premier team name
     * @param teamTag Premier team tag
     * @returns Premier team retrieved successfully
     */
  async getByName(affinity, teamName, teamTag) {
    return await v2_getLivePremierTeamByName(
      this.apiKey,
      affinity,
      teamName,
      teamTag
    );
  }
  /**
     * @link https://docs.henrikdev.xyz/api-reference/valorant/get-live-premier-team-by-player-puuid-v2?playground=open
     * @param affinity Region/affinity; case-insensitive
  Valorant affinity. Inputs are case-insensitive.
  Available options: na, 
  eu, 
  ap, 
  kr, 
  br, 
  latam 
     * @param puuid Player UUID
     * @returns Player's Premier team retrieved successfully
     */
  async getByPuuid(affinity, puuid) {
    return await v2_getLivePremierTeamByPuuid(this.apiKey, affinity, puuid);
  }
  /**
     * @link https://docs.henrikdev.xyz/api-reference/valorant/get-live-premier-team-by-player-riot-id-v2
     * @param affinity Region/affinity; case-insensitive
  Valorant affinity. Inputs are case-insensitive.
  Available options: na, 
  eu, 
  ap, 
  kr, 
  br, 
  latam 
     * @param playerName Player Riot ID name
     * @param playerTag Player Riot ID tag
     * @returns Player's Premier team retrieved successfully
     */
  async getByPlayerName(affinity, playerName, playerTag) {
    return await v2_getLivePremierTeamByPlayerName(
      this.apiKey,
      affinity,
      playerName,
      playerTag
    );
  }
};

// src/premier/index.ts
var PremierCategory = class {
  constructor(apiKey) {
    this.apiKey = apiKey;
    this.v1 = new v1_PremierCategory(this.apiKey);
    this.v2 = new v2_PremierCategory(this.apiKey);
  }
  apiKey;
  v1;
  v2;
};

// src/premier-history/v1/getPremierTeamHistoryById.ts
async function v1_getPremierTeamHistoryById(apiKey, id, season) {
  return await doApiRequest(
    apiKey,
    `/valorant/v1/premier/${id}/history`,
    { season },
    { method: "GET" }
  );
}

// src/premier-history/v1/getPremierTeamHistoryByName.ts
async function v1_getPremierTeamHistoryByName(apiKey, name, tag, season) {
  return await doApiRequest(
    apiKey,
    `/valorant/v1/premier/${name}/${tag}/history`,
    { season },
    { method: "GET" }
  );
}

// src/premier-history/v1/index.ts
var v1_PremierHistoryCategory = class {
  constructor(apiKey) {
    this.apiKey = apiKey;
  }
  apiKey;
  /**
   * @link https://docs.henrikdev.xyz/api-reference/valorant/get-premier-team-history-by-name-v1
   * @param name Team name
   * @param tag Team tag
   * @param season Premier season id (optional)
   * @returns Premier team history retrieved successfully
   */
  async getByName(name, tag, season) {
    return await v1_getPremierTeamHistoryByName(this.apiKey, name, tag, season);
  }
  /**
   * @link https://docs.henrikdev.xyz/api-reference/valorant/get-premier-team-history-by-id-v1
   * @param id Team UUID
   * @param season Premier season id (optional)
   * @returns Premier team history retrieved successfully
   */
  async getById(id, season) {
    return await v1_getPremierTeamHistoryById(this.apiKey, id, season);
  }
};

// src/premier-history/index.ts
var PremierHistoryCategory = class {
  constructor(apiKey) {
    this.apiKey = apiKey;
    this.v1 = new v1_PremierHistoryCategory(this.apiKey);
  }
  apiKey;
  v1;
};

// src/premier-leaderboard/v1/getPremierLeaderboard.ts
async function v1_getPremierLeaderboard(apiKey, affinity, conference, division, season) {
  return await doApiRequest(
    apiKey,
    `/valorant/v1/premier/leaderboard/${affinity}`,
    { conference, division, season },
    { method: "GET" }
  );
}

// src/premier-leaderboard/v1/index.ts
var v1_PremierLeaderboardCategory = class {
  constructor(apiKey) {
    this.apiKey = apiKey;
  }
  apiKey;
  /**
   * @link https://docs.henrikdev.xyz/api-reference/valorant/get-premier-leaderboard-v1
   * @param affinity Region/affinity (e.g., na, eu, ap, kr)
   * @param conference Conference filter (optional)
   * @param division Division filter (optional)
   * @param season Premier season id (optional)
   * @returns Premier leaderboard retrieved successfully
   */
  async get(affinity, conference, division, season) {
    return await v1_getPremierLeaderboard(
      this.apiKey,
      affinity,
      conference,
      division,
      season
    );
  }
};

// src/premier-leaderboard/index.ts
var PremierLeaderboardCategory = class {
  constructor(apiKey) {
    this.apiKey = apiKey;
    this.v1 = new v1_PremierLeaderboardCategory(this.apiKey);
  }
  apiKey;
  v1;
};

// src/premium/v1/addPremiumWebhookUser.ts
async function v1_addPremiumWebhookUser(apiKey, enabled, events, name, puuid, tag) {
  return await doApiRequest(
    apiKey,
    "/public/v1/premium/webhook/users",
    {},
    {
      method: "POST",
      body: JSON.stringify({ enabled, events, name, puuid, tag })
    }
  );
}

// src/premium/v1/deletePremiumWebhookUser.ts
async function v1_deletePremiumWebhookUser(apiKey, id) {
  return await doApiRequest(
    apiKey,
    `/public/v1/premium/webhook/users/${id}`,
    {},
    { method: "DELETE" }
  );
}

// src/premium/v1/getPremiumWebhookSettings.ts
async function v1_getPremiumWebhookSettings(apiKey) {
  return await doApiRequest(
    apiKey,
    "/public/v1/premium/webhook",
    {},
    { method: "GET" }
  );
}

// src/premium/v1/updatePremiumWebhookUser.ts
async function v1_updatePremiumWebhookUser(apiKey, id, events) {
  return await doApiRequest(
    apiKey,
    `/public/v1/premium/webhook/users/${id}`,
    {},
    { method: "PUT", body: JSON.stringify({ events }) }
  );
}

// src/premium/v1/index.ts
var v1_PremiumCategory = class {
  constructor(apiKey) {
    this.apiKey = apiKey;
  }
  apiKey;
  /**
   * @link https://docs.henrikdev.xyz/api-reference/premium/get-premium-webhook-settings
   * @returns Premium webhook settings and tracked users retrieved successfully
   */
  async getWebhookSettings() {
    return await v1_getPremiumWebhookSettings(this.apiKey);
  }
  /**
   * @link https://docs.henrikdev.xyz/api-reference/premium/add-premium-webhook-user
   * @param enabled
   * @param events
   * @param name
   * @param puuid
   * @param tag
   * @returns Tracked user added successfully
   */
  async addWebhookUser(enabled, events, name, puuid, tag) {
    return await v1_addPremiumWebhookUser(
      this.apiKey,
      enabled,
      events,
      name,
      puuid,
      tag
    );
  }
  /**
   * @link https://docs.henrikdev.xyz/api-reference/premium/update-premium-webhook-user
   * @param id Tracked user id
   * @param events
   * @returns Tracked user updated successfully
   */
  async updateWebhookUser(id, events) {
    return await v1_updatePremiumWebhookUser(this.apiKey, id, events);
  }
  /**
   * @link https://docs.henrikdev.xyz/api-reference/premium/delete-premium-webhook-user
   * @param id Tracked user id
   * @returns Tracked user removed successfully
   */
  async deleteWebhookUser(id) {
    return await v1_deletePremiumWebhookUser(this.apiKey, id);
  }
};

// src/premium/index.ts
var PremiumCategory = class {
  constructor(apiKey) {
    this.apiKey = apiKey;
    this.v1 = new v1_PremiumCategory(this.apiKey);
  }
  apiKey;
  v1;
};

// src/store/getFeaturedStoreItems.ts
async function getFeaturedStoreItems(apiKey, version) {
  return await doApiRequest(
    apiKey,
    `/valorant/${version}/store-featured`,
    {},
    { method: "GET" }
  );
}

// src/store/getStoreOffers.ts
async function getStoreOffers(apiKey, version) {
  return await doApiRequest(
    apiKey,
    `/valorant/${version}/store-offers`,
    {},
    { method: "GET" }
  );
}

// src/store/index.ts
var StoreCategory = class {
  constructor(apiKey) {
    this.apiKey = apiKey;
  }
  apiKey;
  /**
   * @link https://docs.henrikdev.xyz/api-reference/valorant/get-featured-store-items
   * @param version API version (v1, v2)
   * @returns Store featured items retrieved successfully
   */
  async getFeaturedItems(version) {
    return await getFeaturedStoreItems(this.apiKey, version);
  }
  /**
   * @deprecated
   * @link https://docs.henrikdev.xyz/api-reference/valorant/get-store-offers
   * @param version API version (v1, v2)
   * @returns Store offers retrieved successfully
   */
  async getOffers(version) {
    return await getStoreOffers(this.apiKey, version);
  }
};

// src/stored-matches/v1/getStoredMatchesByName.ts
async function v1_getStoredMatchesByName(apiKey, affinity, name, tag, mode, map, size) {
  return await doApiRequest(
    apiKey,
    `/valorant/v1/stored-matches/${affinity}/${name}/${tag}`,
    { mode, map, size: size?.toString() },
    { method: "GET" }
  );
}

// src/stored-matches/v1/getStoredMatchesByPuuid.ts
async function v1_getStoredMatchesByPuuid(apiKey, affinity, puuid, mode, map, size) {
  return await doApiRequest(
    apiKey,
    `/valorant/v1/by-puuid/stored-matches/${affinity}/${puuid}`,
    { mode, map, size: size?.toString() },
    { method: "GET" }
  );
}

// src/stored-matches/v1/index.ts
var v1_StoredMatchesCategory = class {
  constructor(apiKey) {
    this.apiKey = apiKey;
  }
  apiKey;
  /**
   * @link https://docs.henrikdev.xyz/api-reference/valorant/get-stored-matches-by-name-v1
   * @param affinity Region/affinity (e.g., na, eu, ap, kr)
   * @param name Riot ID name
   * @param tag Riot ID tag
   * @param mode Game mode filter (optional)
   * @param map Map filter (optional)
   * @param size Number of results (optional)
   * @returns Stored match history retrieved successfully
   */
  async getByName(affinity, name, tag, mode, map, size) {
    return await v1_getStoredMatchesByName(
      this.apiKey,
      affinity,
      name,
      tag,
      mode,
      map,
      size
    );
  }
  /**
   * @link https://docs.henrikdev.xyz/api-reference/valorant/get-stored-matches-by-puuid-v1
   * @param affinity Region/affinity (e.g., na, eu, ap, kr)
   * @param puuid Player UUID
   * @param mode Game mode filter (optional)
   * @param map Map filter (optional)
   * @param size Number of results (optional)
   * @returns Stored match history retrieved successfully
   */
  async getByPuuid(affinity, puuid, mode, map, size) {
    return await v1_getStoredMatchesByPuuid(
      this.apiKey,
      affinity,
      puuid,
      mode,
      map,
      size
    );
  }
};

// src/stored-matches/index.ts
var StoredMatchesCategory = class {
  constructor(apiKey) {
    this.apiKey = apiKey;
    this.v1 = new v1_StoredMatchesCategory(this.apiKey);
  }
  apiKey;
  v1;
};

// src/stored-mmr-history/v1/getStoredMMRHistoryByName.ts
async function v1_getStoredMMRHistoryByName(apiKey, affinity, name, tag, size) {
  return await doApiRequest(
    apiKey,
    `/valorant/v1/stored-mmr-history/${affinity}/${name}/${tag}`,
    { size: size?.toString() },
    { method: "GET" }
  );
}

// src/stored-mmr-history/v1/getStoredMMRHistoryByPuuid.ts
async function v1_getStoredMMRHistoryByPuuid(apiKey, affinity, puuid, size) {
  return await doApiRequest(
    apiKey,
    `/valorant/v1/by-puuid/stored-mmr-history/${affinity}/${puuid}`,
    { size: size?.toString() },
    { method: "GET" }
  );
}

// src/stored-mmr-history/v1/index.ts
var v1_StoredMMRHistoryCategory = class {
  constructor(apiKey) {
    this.apiKey = apiKey;
  }
  apiKey;
  /**
   * @link https://docs.henrikdev.xyz/api-reference/valorant/get-stored-mmr-history-by-name-v1
   * @param affinity Region/affinity (e.g., na, eu, ap, kr)
   * @param name Riot ID name
   * @param tag Riot ID tag
   * @param size Number of results (optional)
   * @returns Stored MMR history retrieved successfully
   */
  async getByName(affinity, name, tag, size) {
    return await v1_getStoredMMRHistoryByName(
      this.apiKey,
      affinity,
      name,
      tag,
      size
    );
  }
  /**
   * @link https://docs.henrikdev.xyz/api-reference/valorant/get-stored-mmr-history-by-puuid-v1
   * @param affinity Region/affinity (e.g., na, eu, ap, kr)
   * @param puuid Player UUID
   * @param size Number of results (optional)
   * @returns Stored MMR history retrieved successfully
   */
  async getByPuuid(affinity, puuid, size) {
    return await v1_getStoredMMRHistoryByPuuid(
      this.apiKey,
      affinity,
      puuid,
      size
    );
  }
};

// src/stored-mmr-history/v2/getStoredMMRHistoryByName.ts
async function v2_getStoredMMRHistoryByName(apiKey, affinity, platform, name, tag, size) {
  return await doApiRequest(
    apiKey,
    `/valorant/v2/stored-mmr-history/${affinity}/${platform}/${name}/${tag}`,
    { size: size?.toString() },
    { method: "GET" }
  );
}

// src/stored-mmr-history/v2/getStoredMMRHistoryByPuuid.ts
async function v2_getStoredMMRHistoryByPuuid(apiKey, affinity, platform, puuid, size) {
  return await doApiRequest(
    apiKey,
    `/valorant/v2/by-puuid/stored-mmr-history/${affinity}/${platform}/${puuid}`,
    { size: size?.toString() },
    { method: "GET" }
  );
}

// src/stored-mmr-history/v2/index.ts
var v2_StoredMMRHistoryCategory = class {
  constructor(apiKey) {
    this.apiKey = apiKey;
  }
  apiKey;
  /**
   * @link https://docs.henrikdev.xyz/api-reference/valorant/get-stored-mmr-history-by-name-v2
   * @param affinity Region/affinity (e.g., na, eu, ap, kr)
   * @param platform Platform (pc, console)
   * @param name Riot ID name
   * @param tag Riot ID name
   * @param size Number of results (optional)
   * @returns Stored MMR history retrieved successfully
   */
  async getByName(affinity, platform, name, tag, size) {
    return await v2_getStoredMMRHistoryByName(
      this.apiKey,
      affinity,
      platform,
      name,
      tag,
      size
    );
  }
  /**
   * @link https://docs.henrikdev.xyz/api-reference/valorant/get-stored-mmr-history-by-puuid-v2
   * @param affinity Region/affinity (e.g., na, eu, ap, kr)
   * @param platform Platform (pc, console)
   * @param puuid Player UUID
   * @param size Number of results (optional)
   * @returns Stored MMR history retrieved successfully
   */
  async getByPuuid(affinity, platform, puuid, size) {
    return await v2_getStoredMMRHistoryByPuuid(
      this.apiKey,
      affinity,
      platform,
      puuid,
      size
    );
  }
};

// src/stored-mmr-history/index.ts
var StoredMMRHistoryCategory = class {
  constructor(apiKey) {
    this.apiKey = apiKey;
    this.v1 = new v1_StoredMMRHistoryCategory(this.apiKey);
    this.v2 = new v2_StoredMMRHistoryCategory(this.apiKey);
  }
  apiKey;
  v1;
  v2;
};

// src/vlr/v2/getVlrEsportsEvents.ts
async function v2_getVlrEsportsEvents(apiKey, region, type, page) {
  return await doApiRequest(
    apiKey,
    "/valorant/v2/esports/vlr/events",
    { region, type, page: page?.toString() },
    { method: "GET" }
  );
}

// src/vlr/v2/getVlrEventMatches.ts
async function v2_getVlrEventMatches(apiKey, eventId) {
  return await doApiRequest(
    apiKey,
    `/valorant/v2/esports/vlr/events/${eventId}/matches`,
    {},
    { method: "GET" }
  );
}

// src/vlr/v2/getVlrMatchDetails.ts
async function v2_getVlrMatchDetails(apiKey, matchId) {
  return await doApiRequest(
    apiKey,
    `/valorant/v2/esports/vlr/matches/${matchId}`,
    {},
    { method: "GET" }
  );
}

// src/vlr/v2/getVlrPlayer.ts
async function v2_getVlrPlayer(apiKey, player, timespan) {
  return await doApiRequest(
    apiKey,
    `/valorant/v2/esports/vlr/players/${player}`,
    { timespan },
    { method: "GET" }
  );
}

// src/vlr/v2/getVlrPlayerMatches.ts
async function v2_getVlrPlayerMatches(apiKey, player, page) {
  return await doApiRequest(
    apiKey,
    `/valorant/v2/esports/vlr/players/${player}/matches`,
    {
      page: page?.toString()
    }
  );
}

// src/vlr/v2/getVlrTeam.ts
async function v2_getVlrTeam(apiKey, teamId) {
  return await doApiRequest(
    apiKey,
    `/valorant/v2/esports/vlr/teams/${teamId}`,
    {},
    { method: "GET" }
  );
}

// src/vlr/v2/getVlrTeamMatches.ts
async function v2_getVlrTeamMatches(apiKey, teamId, page) {
  return await doApiRequest(
    apiKey,
    `/valorant/v2/esports/vlr/teams/${teamId}/matches`,
    {
      page: page?.toString()
    }
  );
}

// src/vlr/v2/getVlrTeamTransactions.ts
async function v2_getVlrTeamTransactions(apiKey, teamId) {
  return await doApiRequest(
    apiKey,
    `/valorant/v2/esports/vlr/teams/${teamId}/transactions`
  );
}

// src/vlr/v2/index.ts
var v2_VlrCategory = class {
  constructor(apiKey) {
    this.apiKey = apiKey;
  }
  apiKey;
  /**
   * @link https://docs.henrikdev.xyz/api-reference/valorant/get-vlr-esports-events-v2
   * @param region
   * @param type
   * @param page
   * @returns Esports events retrieved successfully
   */
  async getEsportsEvents(region, type, page) {
    return await v2_getVlrEsportsEvents(this.apiKey, region, type, page);
  }
  /**
   * @link https://docs.henrikdev.xyz/api-reference/valorant/get-vlr-event-matches-v2
   * @param eventId
   * @returns Esports event matches retrieved successfully
   */
  async getEventMatches(eventId) {
    return await v2_getVlrEventMatches(this.apiKey, eventId);
  }
  /**
   * @link https://docs.henrikdev.xyz/api-reference/valorant/get-vlr-match-details-v2
   * @param matchId
   * @returns Esports match details retrieved successfully
   */
  async getMatchDetails(matchId) {
    return await v2_getVlrMatchDetails(this.apiKey, matchId);
  }
  /**
   * @link https://docs.henrikdev.xyz/api-reference/valorant/get-vlr-team-v2
   * @param teamId
   * @returns Esports team profile retrieved successfully
   */
  async getTeam(teamId) {
    return await v2_getVlrTeam(this.apiKey, teamId);
  }
  /**
   * @link https://docs.henrikdev.xyz/api-reference/valorant/get-vlr-team-matches-v2
   * @param teamId
   * @param page
   * @returns Esports team matches retrieved successfully
   */
  async getTeamMatches(teamId, page) {
    return await v2_getVlrTeamMatches(this.apiKey, teamId, page);
  }
  /**
   * @link https://docs.henrikdev.xyz/api-reference/valorant/get-vlr-team-transactions-v2
   * @param teamId
   * @returns Esports team transactions retrieved successfully
   */
  async getTeamTransactions(teamId) {
    return await v2_getVlrTeamTransactions(this.apiKey, teamId);
  }
  /**
   * @link https://docs.henrikdev.xyz/api-reference/valorant/get-vlr-player-v2
   * @param player
   * @param timespan
   * @returns Esports player profile retrieved successfully
   */
  async getPlayer(player, timespan) {
    return await v2_getVlrPlayer(this.apiKey, player, timespan);
  }
  /**
   * @link https://docs.henrikdev.xyz/api-reference/valorant/get-vlr-player-matches-v2
   * @param player
   * @param page
   * @returns Esports player matches retrieved successfully
   */
  async getPlayerMatches(player, page) {
    return await v2_getVlrPlayerMatches(this.apiKey, player, page);
  }
};

// src/vlr/index.ts
var VlrCategory = class {
  constructor(apiKey) {
    this.apiKey = apiKey;
    this.v2 = new v2_VlrCategory(this.apiKey);
  }
  apiKey;
  v2;
};

// src/index.ts
var UnofficialValorantAPI = class {
  constructor(apiKey) {
    this.apiKey = apiKey;
    this.Accolades = new AccoladesCategory(this.apiKey);
    this.Account = new AccountCategory(this.apiKey);
    this.AgentMastery = new AgentMasteryCategory(this.apiKey);
    this.Crosshair = new CrosshairCategory(this.apiKey);
    this.Esports = new EsportsCategory(this.apiKey);
    this.Leaderboard = new LeaderboardCategory(this.apiKey);
    this.Match_Details = new MatchDetailsCategory(this.apiKey);
    this.Matches = new MatchesCategory(this.apiKey);
    this.Misc = new MiscCategory(this.apiKey);
    this.MMR = new MMRCategory(this.apiKey);
    this.MMR_History = new MMRHistoryCategory(this.apiKey);
    this.Premier = new PremierCategory(this.apiKey);
    this.Premier_History = new PremierHistoryCategory(this.apiKey);
    this.Premier_Leaderboard = new PremierLeaderboardCategory(this.apiKey);
    this.Premium = new PremiumCategory(this.apiKey);
    this.Store = new StoreCategory(this.apiKey);
    this.Stored_Matches = new StoredMatchesCategory(this.apiKey);
    this.Stored_MMR_History = new StoredMMRHistoryCategory(this.apiKey);
    this.Vlr = new VlrCategory(this.apiKey);
  }
  apiKey;
  Accolades;
  Account;
  AgentMastery;
  Crosshair;
  Esports;
  Leaderboard;
  Match_Details;
  Matches;
  Misc;
  MMR;
  MMR_History;
  Premier;
  Premier_History;
  Premier_Leaderboard;
  Premium;
  Store;
  Stored_Matches;
  Stored_MMR_History;
  Vlr;
};
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  UnofficialValorantAPI
});
//# sourceMappingURL=index.cjs.map