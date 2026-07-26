export type AudioType = 'sub' | 'dub';

export interface Anime {
  id: string;
  malId?: number;
  aniListId?: number;
  title: string;
  titleJapanese?: string;
  englishTitle?: string;
  poster: string;
  banner?: string;
  synopsis: string;
  genres: string[];
  score: number;
  status: 'Currently Airing' | 'Finished Airing' | 'Not Yet Aired';
  totalEpisodes: number;
  currentEpisode?: number;
  releaseYear: number;
  season?: 'SPRING' | 'SUMMER' | 'FALL' | 'WINTER';
  studio?: string;
  rating?: string;
  type: 'TV' | 'Movie' | 'OVA' | 'ONA' | 'Special';
  duration?: string;
  isTrending?: boolean;
  isPopular?: boolean;
  hasSub?: boolean;
  hasDub?: boolean;
}

export interface Episode {
  id: string;
  number: number;
  title: string;
  thumbnail?: string;
  duration?: string;
  isFiller?: boolean;
  isDubAvailable?: boolean;
  airDate?: string;
}

export interface ServerSource {
  id: string;
  name: string;
  quality: string;
  type: 'iframe' | 'hls' | 'mp4';
  url: string;
  isSub: boolean;
  isDub: boolean;
  priority: number;
}

export interface Character {
  id: string;
  name: string;
  role: string;
  image: string;
  voiceActor?: {
    name: string;
    image?: string;
    language?: string;
  };
}

export interface AnimeDetails extends Anime {
  episodes: Episode[];
  characters: Character[];
  recommendations: Anime[];
  trailerUrl?: string;
}

export interface FilterState {
  query: string;
  genre: string;
  season: string;
  year: string;
  type: string;
  status: string;
  sort: 'popularity' | 'trending' | 'score' | 'latest';
  page: number;
}

export type WatchStatus = 'watching' | 'plan_to_watch' | 'completed' | 'on_hold' | 'favorite';

export interface UserBookmark {
  animeId: string;
  anime: Anime;
  addedAt: string;
  status: WatchStatus;
}

export interface WatchHistoryItem {
  animeId: string;
  animeTitle: string;
  poster: string;
  episodeId: string;
  episodeNumber: number;
  episodeTitle: string;
  progressSeconds: number;
  totalDurationSeconds: number;
  lastWatchedAt: string;
  audioType: AudioType;
}

export type NeonAccent = 'cyan' | 'violet' | 'amber' | 'emerald';

export interface AppSettings {
  accent: NeonAccent;
  autoNextEpisode: boolean;
  defaultAudio: AudioType;
}
