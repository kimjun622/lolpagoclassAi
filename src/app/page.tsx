'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { getLatestVersion, getChampionIconUrl, getProfileIconUrl } from '@/lib/ddragon';

// Define types locally for the client component
interface SummonerInfo {
  account: {
    gameName: string;
    tagLine: string;
    puuid: string;
  };
  summoner: {
    summonerLevel: number;
    profileIconId: number;
  };
}

interface MatchInfo {
  matchId: string;
  championName: string;
  kills: number;
  deaths: number;
  assists: number;
  kda: number;
  win: boolean;
  queueId: number;
  gameDuration: number;
  gameDate: number;
}

export default function Home() {
  const [searchInput, setSearchInput] = useState('');
  const [summoner, setSummoner] = useState<SummonerInfo | null>(null);
  const [matches, setMatches] = useState<MatchInfo[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [ddVersion, setDdVersion] = useState<string>('');

  useEffect(() => {
    getLatestVersion().then(setDdVersion).catch(console.error);
  }, []);

  const handleSearch = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!searchInput.includes('#')) {
      setError('게임명#태그 형식으로 입력해주세요. (예: Hide on bush#KR1)');
      return;
    }

    const [gameName, ...tagParts] = searchInput.split('#');
    const tagLine = tagParts.join('#');

    if (!gameName || !tagLine) {
      setError('게임명과 태그를 모두 정확히 입력해주세요.');
      return;
    }

    setLoading(true);
    setError('');
    setSummoner(null);
    setMatches([]);

    try {
      // 1. Fetch summoner
      const summonerRes = await fetch(`/api/summoner?gameName=${encodeURIComponent(gameName.trim())}&tagLine=${encodeURIComponent(tagLine.trim())}`);
      if (!summonerRes.ok) {
        const errorData = await summonerRes.json();
        throw new Error(errorData.error || '소환사 정보를 찾을 수 없습니다.');
      }
      const summonerData: SummonerInfo = await summonerRes.json();
      setSummoner(summonerData);

      // 2. Fetch matches
      const matchesRes = await fetch(`/api/matches?puuid=${encodeURIComponent(summonerData.account.puuid)}`);
      if (!matchesRes.ok) {
        const errorData = await matchesRes.json();
        throw new Error(errorData.error || '매치 정보를 불러오는데 실패했습니다.');
      }
      const matchesData: MatchInfo[] = await matchesRes.json();
      setMatches(matchesData);

    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const getQueueType = (queueId: number) => {
    switch (queueId) {
      case 420: return '솔로 랭크';
      case 430: return '일반';
      case 440: return '자유 랭크';
      case 450: return '무작위 총력전';
      default: return '기타 게임';
    }
  };

  const formatDuration = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}분 ${s}초`;
  };

  return (
    <main className="min-h-screen bg-[#0F1419] text-gray-100 p-8 flex flex-col items-center font-sans">
      <h1 className="text-4xl font-bold mb-8 tracking-wider text-white">LolPAGO Class</h1>

      <form onSubmit={handleSearch} className="w-full max-w-lg mb-8 flex gap-2">
        <input
          type="text"
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          placeholder="게임명#태그 (예: Hide on bush#KR1)"
          className="flex-1 bg-[#1E2328] border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-colors"
        />
        <button
          type="submit"
          disabled={loading}
          className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-800 disabled:opacity-50 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
        >
          검색
        </button>
      </form>

      <div className="w-full max-w-2xl">
        {loading && (
          <div className="text-center py-10 text-gray-400 animate-pulse">
            <span className="text-xl">검색 중...</span>
          </div>
        )}

        {error && (
          <div className="bg-red-500/10 border border-red-500/50 text-red-400 p-4 rounded-lg text-center mb-8">
            {error}
          </div>
        )}

        {!loading && !error && summoner && (
          <div className="flex flex-col gap-6">
            {/* Profile Card */}
            <div className="bg-[#1E2328] rounded-xl p-6 flex items-center gap-6 border border-gray-800 shadow-lg">
              {ddVersion && (
                <div className="shrink-0 relative w-[64px] h-[64px]">
                  <Image
                    src={getProfileIconUrl(ddVersion, summoner.summoner.profileIconId)}
                    alt="Profile Icon"
                    fill
                    className="rounded-2xl object-cover"
                    sizes="64px"
                  />
                </div>
              )}
              <div className="flex-1">
                <h2 className="text-2xl font-bold text-white mb-1">
                  {summoner.account.gameName} <span className="text-gray-500 text-lg font-normal">#{summoner.account.tagLine}</span>
                </h2>
                <p className="text-gray-400">레벨 {summoner.summoner.summonerLevel}</p>
              </div>
            </div>

            {/* Match List */}
            <div className="flex flex-col gap-3">
              {matches.length === 0 ? (
                <div className="text-center text-gray-500 py-4">최근 전적이 없습니다.</div>
              ) : (
                matches.map((match) => (
                  <div
                    key={match.matchId}
                    className="bg-[#1E2328] rounded-r-xl overflow-hidden flex shadow-sm border-y border-r border-gray-800"
                    style={{ borderLeft: `4px solid ${match.win ? '#5383E8' : '#E84057'}` }}
                  >
                    <div className="p-4 flex-1 flex flex-col justify-center">
                      <div className="flex justify-between items-start mb-2">
                        <div className="flex items-center gap-4">
                          {ddVersion && (
                            <div className="shrink-0 relative w-[48px] h-[48px]">
                              <Image
                                src={getChampionIconUrl(ddVersion, match.championName)}
                                alt={match.championName}
                                fill
                                className="rounded-full object-cover"
                                sizes="48px"
                              />
                            </div>
                          )}
                          <div>
                            <h3 className="text-xl font-bold text-white">{match.championName}</h3>
                            <div className="text-sm text-gray-400 mt-1 flex gap-2">
                              <span>{getQueueType(match.queueId)}</span>
                              <span>•</span>
                              <span>{formatDuration(match.gameDuration)}</span>
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="font-semibold text-lg tracking-wide text-gray-200">
                            {match.kills} / <span className="text-red-400">{match.deaths}</span> / {match.assists}
                          </div>
                          <div className="text-sm text-gray-500 mt-1">
                            {match.kda.toFixed(2)}:1 평점
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
