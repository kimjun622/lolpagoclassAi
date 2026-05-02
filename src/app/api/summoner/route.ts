import { NextRequest, NextResponse } from 'next/server';
import { getAccountByRiotId, getSummonerByPuuid } from '@/lib/riot';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const gameName = searchParams.get('gameName');
    const tagLine = searchParams.get('tagLine');

    if (!gameName || !tagLine) {
      return NextResponse.json(
        { error: 'gameName and tagLine query parameters are required' },
        { status: 400 }
      );
    }

    const account = await getAccountByRiotId(gameName, tagLine);
    const summoner = await getSummonerByPuuid(account.puuid);

    return NextResponse.json({ account, summoner }, { status: 200 });
  } catch (error) {
    console.error('API Route /api/summoner Error:', error);
    
    const message = error instanceof Error ? error.message : 'Internal Server Error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
