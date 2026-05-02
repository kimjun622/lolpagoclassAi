let cachedVersion: string | null = null;

export async function getLatestVersion(): Promise<string> {
  if (cachedVersion) return cachedVersion;
  
  try {
    const res = await fetch('https://ddragon.leagueoflegends.com/api/versions.json');
    if (!res.ok) {
      throw new Error(`Failed to fetch DDragon versions: ${res.status}`);
    }
    const versions: string[] = await res.json();
    cachedVersion = versions[0];
    return cachedVersion;
  } catch (error) {
    console.error('Error fetching Data Dragon version:', error);
    // Fallback version if the API fails
    return '14.10.1';
  }
}

export function getChampionIconUrl(version: string, championName: string): string {
  return `https://ddragon.leagueoflegends.com/cdn/${version}/img/champion/${championName}.png`;
}

export function getProfileIconUrl(version: string, profileIconId: number): string {
  return `https://ddragon.leagueoflegends.com/cdn/${version}/img/profileicon/${profileIconId}.png`;
}
