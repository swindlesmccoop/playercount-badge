import { formatPlayerCount } from '../constants';

export interface PlayerCount {
  count: number;
  formatted: string;
}

interface CacheEntry {
  value: PlayerCount | null;
  fetchedAt: number;
}

const CACHE_TTL_MS = 25_000;
const cache = new Map<number, CacheEntry>();

export function clearPlayerCountCache(appId?: number): void {
  if (appId === undefined) {
    cache.clear();
    return;
  }
  cache.delete(appId);
}

export async function fetchPlayerCount(
  appId: number,
  options: { bypassCache?: boolean } = {},
): Promise<PlayerCount | null> {
  if (!options.bypassCache) {
    const cached = cache.get(appId);
    if (cached && Date.now() - cached.fetchedAt < CACHE_TTL_MS) {
      return cached.value;
    }
  }

  try {
    const json: any = await backend.FetchPlayerCount(appId);
    // Millennium decodes a JSON string returned by Lua before it reaches the frontend.
    const data = typeof json === 'string' ? JSON.parse(json) : json;
    const result = data?.response;

    if (!result || result.result !== 1 || typeof result.player_count !== 'number') {
      cache.set(appId, { value: null, fetchedAt: Date.now() });
      return null;
    }

    const value: PlayerCount = {
      count: result.player_count,
      formatted: formatPlayerCount(result.player_count),
    };

    cache.set(appId, { value, fetchedAt: Date.now() });
    return value;
  } catch (e) {
    console.error('[PlayerCount] error fetching count:', e);
    cache.set(appId, { value: null, fetchedAt: Date.now() });
    return null;
  }
}
