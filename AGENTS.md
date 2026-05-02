# 프로젝트 개요
이 프로젝트는 League of Legends 전적검색 MVP 웹사이트입니다.
검색창에 '게임명#태그'를 입력하면 한국 서버 기준 소환사 프로필과
최근 5경기 매치 정보를 보여줍니다.

## 기술 스택
- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- 패키지 매니저: npm

## 절대 규칙
- `RIOT_API_KEY`는 `process.env.RIOT_API_KEY` 로만 읽는다. 절대 코드에 직접 박지 말 것.
- RIOT API 호출은 반드시 서버 라우트(`/app/api/...`)에서만 한다. 클라이언트 컴포넌트(`'use client'`)에서 직접 호출하지 말 것.
- 모든 API 응답에 `try-catch` 에러 처리를 넣는다.
- TypeScript 타입을 정의하고, `any` 타입은 쓰지 않는다.

## RIOT API 엔드포인트 (한국 서버)
```text
계정 조회 (Account-V1) — asia 리전
GET https://asia.api.riotgames.com/riot/account/v1/accounts/by-riot-id/{gameName}/{tagLine}
응답: { puuid, gameName, tagLine }

소환사 정보 (Summoner-V4) — kr 리전
GET https://kr.api.riotgames.com/lol/summoner/v4/summoners/by-puuid/{puuid}
응답: { id, accountId, puuid, profileIconId, summonerLevel, ... }

매치 ID 리스트 (Match-V5) — asia 리전
GET https://asia.api.riotgames.com/lol/match/v5/matches/by-puuid/{puuid}/ids?count=5
응답: ["KR_1234567890", ...] (matchId 문자열 배열)

매치 상세 (Match-V5) — asia 리전
GET https://asia.api.riotgames.com/lol/match/v5/matches/{matchId}
응답: { metadata, info: { participants: [...] } }
participants 배열에서 puuid가 일치하는 항목이 본인.
```

## 인증 방식
헤더에 `X-Riot-Token: {RIOT_API_KEY}` 를 넣는다.

## Rate Limit
- 개발자 키: 100 requests / 2분
- 매치 상세를 여러 개 가져올 때 `Promise.all` 사용, 단 동시 요청은 5개로 제한 (p-limit 같은 라이브러리 또는 수동 배치)

## Data Dragon (정적 데이터)
- 최신 버전: https://ddragon.leagueoflegends.com/api/versions.json (배열의 [0])
- 챔피언 한글 정보: https://ddragon.leagueoflegends.com/cdn/{version}/data/ko_KR/champion.json
- 챔피언 아이콘: https://ddragon.leagueoflegends.com/cdn/{version}/img/champion/{championName}.png
- 프로필 아이콘: https://ddragon.leagueoflegends.com/cdn/{version}/img/profileicon/{profileIconId}.png

## 폴더 구조 규칙
- `src/app/api/[name]/route.ts` — API 라우트
- `src/app/page.tsx` — 메인 페이지
- `src/components/` — 재사용 UI 컴포넌트
- `src/lib/riot.ts` — RIOT API 호출 유틸
- `src/types/` — TypeScript 타입 정의
