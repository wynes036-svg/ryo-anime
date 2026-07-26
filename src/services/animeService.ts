import { Anime, AnimeDetails, Episode, ServerSource, UserBookmark, WatchHistoryItem, WatchStatus } from '../types';
import { generateServerSources, SAMPLE_ANIME_LIST } from '../data/animeDatabase';

const STORAGE_KEY_BOOKMARKS = 'nova_anime_bookmarks_v1';
const STORAGE_KEY_HISTORY = 'nova_anime_history_v1';
const STORAGE_KEY_SETTINGS = 'nova_anime_settings_v1';

export async function fetchTrendingAnime(): Promise<Anime[]> {
  try {
    const res = await fetch('/api/anime/trending');
    const json = await res.json();
    if (json.success && Array.isArray(json.data)) {
      return json.data;
    }
  } catch (err) {
    console.warn('API error, using database fallback:', err);
  }
  return SAMPLE_ANIME_LIST.filter(a => a.isTrending);
}

export async function fetchPopularAnime(): Promise<Anime[]> {
  try {
    const res = await fetch('/api/anime/popular');
    const json = await res.json();
    if (json.success && Array.isArray(json.data)) {
      return json.data;
    }
  } catch (err) {
    console.warn('API error, using database fallback:', err);
  }
  return SAMPLE_ANIME_LIST.filter(a => a.isPopular);
}

export async function searchAnime(query: string, genre: string = 'All', page: number = 1): Promise<Anime[]> {
  try {
    const params = new URLSearchParams();
    if (query) params.append('q', query);
    if (genre && genre !== 'All') params.append('genre', genre);
    params.append('page', String(page));

    const res = await fetch(`/api/anime/search?${params.toString()}`);
    const json = await res.json();
    if (json.success && Array.isArray(json.data)) {
      return json.data;
    }
  } catch (err) {
    console.warn('Search error:', err);
  }

  let results = [...SAMPLE_ANIME_LIST];
  if (query) {
    const q = query.toLowerCase();
    results = results.filter(a => a.title.toLowerCase().includes(q) || (a.englishTitle && a.englishTitle.toLowerCase().includes(q)));
  }
  if (genre && genre !== 'All') {
    results = results.filter(a => a.genres.includes(genre));
  }
  return results;
}

export async function fetchAnimeDetails(id: string, fallbackAnime?: Anime): Promise<AnimeDetails | null> {
  try {
    const res = await fetch(`/api/anime/details/${id}`);
    if (res.ok) {
      const json = await res.json();
      if (json.success && json.data) {
        return json.data;
      }
    }
  } catch (err) {
    console.warn('Details fetch error:', err);
  }

  const local = SAMPLE_ANIME_LIST.find(a => a.id === id || String(a.malId) === id || String(a.aniListId) === id);
  if (local) return local;

  if (fallbackAnime) {
    const epCount = fallbackAnime.totalEpisodes || 12;
    return {
      ...fallbackAnime,
      episodes: Array.from({ length: epCount }, (_, i) => ({
        id: `${fallbackAnime.id}-ep-${i + 1}`,
        number: i + 1,
        title: `Episode ${i + 1}`,
        thumbnail: fallbackAnime.banner || fallbackAnime.poster,
        duration: fallbackAnime.duration || '24m',
        isFiller: false,
        isDubAvailable: true
      })),
      characters: [
        { id: '1', name: 'Main Protagonist', role: 'Main', image: fallbackAnime.poster }
      ],
      recommendations: SAMPLE_ANIME_LIST.slice(0, 4)
    };
  }

  return null;
}

export async function fetchServerSources(animeId: string, episodeNum: number, isDub: boolean = false): Promise<ServerSource[]> {
  try {
    const res = await fetch(`/api/anime/servers/${animeId}/${episodeNum}?dub=${isDub}`);
    const json = await res.json();
    if (json.success && Array.isArray(json.data)) {
      return json.data;
    }
  } catch (err) {
    console.warn('Server sources fetch error:', err);
  }

  return generateServerSources(animeId, episodeNum, isDub);
}

// Local Storage Managers
export function getBookmarks(): UserBookmark[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY_BOOKMARKS);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    return [];
  }
}

export function saveBookmark(anime: Anime, status: WatchStatus): UserBookmark[] {
  const bookmarks = getBookmarks();
  const existingIdx = bookmarks.findIndex(b => b.animeId === anime.id);

  if (existingIdx >= 0) {
    bookmarks[existingIdx].status = status;
    bookmarks[existingIdx].addedAt = new Date().toISOString();
  } else {
    bookmarks.push({
      animeId: anime.id,
      anime,
      addedAt: new Date().toISOString(),
      status
    });
  }

  localStorage.setItem(STORAGE_KEY_BOOKMARKS, JSON.stringify(bookmarks));
  return bookmarks;
}

export function removeBookmark(animeId: string): UserBookmark[] {
  const bookmarks = getBookmarks().filter(b => b.animeId !== animeId);
  localStorage.setItem(STORAGE_KEY_BOOKMARKS, JSON.stringify(bookmarks));
  return bookmarks;
}

export function getWatchHistory(): WatchHistoryItem[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY_HISTORY);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    return [];
  }
}

export function updateWatchHistory(item: Omit<WatchHistoryItem, 'lastWatchedAt'>): WatchHistoryItem[] {
  const history = getWatchHistory();
  // Filter out previous entries for the same anime to keep the latest episode at top
  const filtered = history.filter(h => h.animeId !== item.animeId);

  const updatedItem: WatchHistoryItem = {
    ...item,
    lastWatchedAt: new Date().toISOString()
  };

  filtered.unshift(updatedItem);

  // Keep top 50
  const sliced = filtered.slice(0, 50);
  localStorage.setItem(STORAGE_KEY_HISTORY, JSON.stringify(sliced));
  return sliced;
}

export function removeFromWatchHistory(animeId: string): WatchHistoryItem[] {
  const history = getWatchHistory().filter(h => h.animeId !== animeId);
  localStorage.setItem(STORAGE_KEY_HISTORY, JSON.stringify(history));
  return history;
}
