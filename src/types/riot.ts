export interface AccountDto {
  puuid: string;
  gameName: string;
  tagLine: string;
}

export interface SummonerDto {
  id: string;
  accountId: string;
  puuid: string;
  profileIconId: number;
  summonerLevel: number;
  revisionDate: number;
}

export interface MatchParticipant {
  puuid: string;
  championId: number;
  championName: string;
  kills: number;
  deaths: number;
  assists: number;
  win: boolean;
  teamPosition: string;
}

export interface MatchInfo {
  gameId: number;
  gameDuration: number;
  queueId: number;
  gameCreation: number;
  participants: MatchParticipant[];
}

export interface MatchMetadata {
  matchId: string;
  participants: string[];
}

export interface MatchDto {
  metadata: MatchMetadata;
  info: MatchInfo;
}

