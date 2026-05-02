import { NextRequest, NextResponse } from 'next/server';
import { getMatchIdsByPuuid, getMatchById } from '@/lib/riot';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const puuid = searchParams.get('puuid');
    const countParam = searchParams.get('count');
    const count = countParam ? parseInt(countParam, 10) : 5;

    if (!puuid) {
      return NextResponse.json(
        { error: 'puuid query parameter is required' },
        { status: 400 }
      );
    }

    // 1. Get match IDs
    const matchIds = await getMatchIdsByPuuid(puuid, count);

    // 2. Fetch match details with concurrency limit (max 5)
    const chunkedMatchIds = [];
    for (let i = 0; i < matchIds.length; i += 5) {
      chunkedMatchIds.push(matchIds.slice(i, i + 5));
    }

    const matches = [];
    for (const chunk of chunkedMatchIds) {
      const chunkPromises = chunk.map(id => getMatchById(id));
      const chunkResults = await Promise.all(chunkPromises);
      matches.push(...chunkResults);
    }

    // 3. Process each match
    const processedMatches = matches.map(match => {
      // Find the participant that matches the given puuid
      const participant = match.info.participants.find(p => p.puuid === puuid);
      if (!participant) {
        return null;
      }

      const kills = participant.kills;
      const deaths = participant.deaths;
      const assists = participant.assists;
      // Calculate KDA safely avoiding division by zero
      const kda = (kills + assists) / Math.max(deaths, 1);

      return {
        matchId: match.metadata.matchId,
        championName: participant.championName,
        kills,
        deaths,
        assists,
        kda: parseFloat(kda.toFixed(2)),
        win: participant.win,
        queueId: match.info.queueId,
        gameDuration: match.info.gameDuration,
        gameDate: match.info.gameCreation, // Riot provides gameCreation in milliseconds
      };
    }).filter(Boolean);

    return NextResponse.json(processedMatches, { status: 200 });
  } catch (error) {
    console.error('API Route /api/matches Error:', error);
    const message = error instanceof Error ? error.message : 'Internal Server Error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
