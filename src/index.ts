import { AccoladesCategory } from "./accolades";
import { AccountCategory } from "./account";
import { AgentMasteryCategory } from "./agent-mastery";
import { CrosshairCategory } from "./crosshair";
import { EsportsCategory } from "./esports";
import { LeaderboardCategory } from "./leaderboard";
import { MatchDetailsCategory } from "./match-details";
import { MatchesCategory } from "./matches";
import { MiscCategory } from "./misc";
import { MMRCategory } from "./mmr";
import { MMRHistoryCategory } from "./mmr-history";
import { PremierCategory } from "./premier";
import { PremierHistoryCategory } from "./premier-history";
import { PremierLeaderboardCategory } from "./premier-leaderboard";
import { PremiumCategory } from "./premium";
import { StoreCategory } from "./store";
import { StoredMatchesCategory } from "./stored-matches";
import { StoredMMRHistoryCategory } from "./stored-mmr-history";
import type {
  DefaultApiResponse,
  DefaultErrorsResponse,
} from "./types/response.type";
import { VlrCategory } from "./vlr";

export class UnofficialValorantAPI {
  constructor(private readonly apiKey: string) {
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

  Accolades: AccoladesCategory;
  Account: AccountCategory;
  AgentMastery: AgentMasteryCategory;
  Crosshair: CrosshairCategory;
  Esports: EsportsCategory;
  Leaderboard: LeaderboardCategory;
  Match_Details: MatchDetailsCategory;
  Matches: MatchesCategory;
  Misc: MiscCategory;
  MMR: MMRCategory;
  MMR_History: MMRHistoryCategory;
  Premier: PremierCategory;
  Premier_History: PremierHistoryCategory;
  Premier_Leaderboard: PremierLeaderboardCategory;
  Premium: PremiumCategory;
  Store: StoreCategory;
  Stored_Matches: StoredMatchesCategory;
  Stored_MMR_History: StoredMMRHistoryCategory;
  Vlr: VlrCategory;
}

export function isError(
  response: DefaultApiResponse<any> | DefaultErrorsResponse,
): boolean {
  if (Object.getOwnPropertyNames(response).includes("errors")) return true;

  return !(
    Object.getOwnPropertyNames(response).includes("data") &&
    Object.getOwnPropertyNames(response).includes("status")
  );
}
