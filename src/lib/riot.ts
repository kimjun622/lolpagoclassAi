import { AccountDto, SummonerDto, MatchDto } from '../types/riot';



export async function getAccountByRiotId(gameName: string, tagLine: string): Promise<AccountDto> {
  try {
    const RIOT_API_KEY = process.env.RIOT_API_KEY;
    if (!RIOT_API_KEY) {
      throw new Error('RIOT_API_KEY is not defined in environment variables');
    }

    const response = await fetch(`https://asia.api.riotgames.com/riot/account/v1/accounts/by-riot-id/${encodeURIComponent(gameName)}/${encodeURIComponent(tagLine)}`, {
      headers: {
        'X-Riot-Token': RIOT_API_KEY,
      },
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch account: ${response.status} ${response.statusText}`);
    }

    const data: AccountDto = await response.json();
    return data;
  } catch (error) {
    console.error('Error in getAccountByRiotId:', error);
    throw error;
  }
}

export async function getSummonerByPuuid(puuid: string): Promise<SummonerDto> {
  try {
    const RIOT_API_KEY = process.env.RIOT_API_KEY;
    if (!RIOT_API_KEY) {
      throw new Error('RIOT_API_KEY is not defined in environment variables');
    }

    const response = await fetch(`https://kr.api.riotgames.com/lol/summoner/v4/summoners/by-puuid/${encodeURIComponent(puuid)}`, {
      headers: {
        'X-Riot-Token': RIOT_API_KEY,
      },
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch summoner: ${response.status} ${response.statusText}`);
    }

    const data: SummonerDto = await response.json();
    return data;
  } catch (error) {
    console.error('Error in getSummonerByPuuid:', error);
    throw error;
  }
}

export async function getMatchIdsByPuuid(puuid: string, count: number = 5): Promise<string[]> {
  try {
    const RIOT_API_KEY = process.env.RIOT_API_KEY;
    if (!RIOT_API_KEY) {
      throw new Error('RIOT_API_KEY is not defined in environment variables');
    }

    const response = await fetch(`https://asia.api.riotgames.com/lol/match/v5/matches/by-puuid/${encodeURIComponent(puuid)}/ids?count=${count}`, {
      headers: {
        'X-Riot-Token': RIOT_API_KEY,
      },
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch match IDs: ${response.status} ${response.statusText}`);
    }

    const data: string[] = await response.json();
    return data;
  } catch (error) {
    console.error('Error in getMatchIdsByPuuid:', error);
    throw error;
  }
}

export async function getMatchById(matchId: string): Promise<MatchDto> {
  try {
    const RIOT_API_KEY = process.env.RIOT_API_KEY;
    if (!RIOT_API_KEY) {
      throw new Error('RIOT_API_KEY is not defined in environment variables');
    }

    const response = await fetch(`https://asia.api.riotgames.com/lol/match/v5/matches/${encodeURIComponent(matchId)}`, {
      headers: {
        'X-Riot-Token': RIOT_API_KEY,
      },
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch match: ${response.status} ${response.statusText}`);
    }

    const data: MatchDto = await response.json();
    return data;
  } catch (error) {
    console.error('Error in getMatchById:', error);
    throw error;
  }
}

