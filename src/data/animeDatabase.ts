import { Anime, AnimeDetails, Episode, ServerSource } from '../types';

export const POPULAR_GENRES = [
  'All',
  'Action',
  'Adventure',
  'Fantasy',
  'Sci-Fi',
  'Shonen',
  'Romance',
  'Comedy',
  'Drama',
  'Supernatural',
  'Slice of Life',
  'Sports',
  'Mystery',
  'Isekai',
  'Horror',
  'Psychological'
];

export const SAMPLE_ANIME_LIST: AnimeDetails[] = [
  {
    id: 'solo-leveling-season-2',
    malId: 58567,
    title: 'Solo Leveling Season 2: Arise from the Shadow',
    englishTitle: 'Solo Leveling S2',
    titleJapanese: '俺だけレベルアップな件 Season 2',
    poster: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=800&q=80',
    banner: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=1600&q=80',
    synopsis: 'In a world where hunters possessing supernatural powers battle deadly monsters inside mysterious gates, Sung Jinwoo, once known as the weakest E-rank hunter, has awakened a unique power that allows him to level up endlessly.',
    genres: ['Action', 'Fantasy', 'Supernatural'],
    score: 8.9,
    status: 'Currently Airing',
    totalEpisodes: 13,
    currentEpisode: 12,
    releaseYear: 2025,
    season: 'WINTER',
    studio: 'A-1 Pictures',
    rating: 'PG-13',
    type: 'TV',
    duration: '24 min per ep',
    isTrending: true,
    isPopular: true,
    hasSub: true,
    hasDub: true,
    trailerUrl: 'https://www.youtube.com/embed/9Bf390E7uW4',
    episodes: Array.from({ length: 13 }, (_, i) => ({
      id: `solo-leveling-ep-${i + 1}`,
      number: i + 1,
      title: `Episode ${i + 1}: ${i === 0 ? 'I’m Used to It' : i === 1 ? 'If I Had One More Chance' : i === 2 ? 'It’s Like a Game' : `Shadow Monarch Rises Part ${i - 2}`}`,
      thumbnail: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=500&q=80',
      duration: '24m',
      isFiller: false,
      isDubAvailable: true,
      airDate: '2025-01-08'
    })),
    characters: [
      { id: '1', name: 'Sung Jinwoo', role: 'Main', image: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=200&q=80', voiceActor: { name: 'Taito Ban', language: 'Japanese' } },
      { id: '2', name: 'Cha Hae-In', role: 'Supporting', image: 'https://images.unsplash.com/photo-1563089145-599997674d42?w=200&q=80', voiceActor: { name: 'Reina Ueda', language: 'Japanese' } },
      { id: '3', name: 'Go Gunhee', role: 'Supporting', image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=200&q=80', voiceActor: { name: 'Genta Nakamura', language: 'Japanese' } }
    ],
    recommendations: []
  },
  {
    id: 'jujutsu-kaisen-season-2',
    malId: 51009,
    title: 'Jujutsu Kaisen Season 2: Shibuya Incident',
    englishTitle: 'Jujutsu Kaisen S2',
    titleJapanese: '呪術廻戦 第2期',
    poster: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=800&q=80',
    banner: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1600&q=80',
    synopsis: 'The past comes to light in the Hidden Inventory arc before the cataclysmic Shibuya Incident erupts on Halloween night, throwing sorcerers and cursed spirits into an all-out war.',
    genres: ['Action', 'Supernatural', 'Shonen', 'Fantasy'],
    score: 8.8,
    status: 'Finished Airing',
    totalEpisodes: 23,
    releaseYear: 2023,
    season: 'SUMMER',
    studio: 'MAPPA',
    rating: 'R - 17+',
    type: 'TV',
    duration: '23 min per ep',
    isTrending: true,
    isPopular: true,
    hasSub: true,
    hasDub: true,
    trailerUrl: 'https://www.youtube.com/embed/pkNEInXgN_0',
    episodes: Array.from({ length: 23 }, (_, i) => ({
      id: `jjk-ep-${i + 1}`,
      number: i + 1,
      title: `Episode ${i + 1}: ${i === 0 ? 'Hidden Inventory' : i === 1 ? 'Hidden Inventory 2' : `Shibuya Incident Arc - Part ${i - 1}`}`,
      thumbnail: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=500&q=80',
      duration: '23m',
      isFiller: false,
      isDubAvailable: true
    })),
    characters: [
      { id: '1', name: 'Gojo Satoru', role: 'Main', image: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=200&q=80', voiceActor: { name: 'Yuuichi Nakamura', language: 'Japanese' } },
      { id: '2', name: 'Yuji Itadori', role: 'Main', image: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=200&q=80', voiceActor: { name: 'Junya Enoki', language: 'Japanese' } }
    ],
    recommendations: []
  },
  {
    id: 'frieren-beyond-journeys-end',
    malId: 52991,
    title: 'Frieren: Beyond Journey’s End',
    englishTitle: 'Frieren',
    titleJapanese: '葬送のフリーレン',
    poster: 'https://images.unsplash.com/photo-1563089145-599997674d42?w=800&q=80',
    banner: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1600&q=80',
    synopsis: 'Elven mage Frieren and her courageous fellow adventurers have defeated the Demon King and brought peace to the land. But Frieren, as an immortal elf, watches her companions age and pass away. She embarks on a new quest to understand humanity.',
    genres: ['Adventure', 'Drama', 'Fantasy', 'Slice of Life'],
    score: 9.3,
    status: 'Finished Airing',
    totalEpisodes: 28,
    releaseYear: 2023,
    season: 'FALL',
    studio: 'Madhouse',
    rating: 'PG-13',
    type: 'TV',
    duration: '24 min per ep',
    isTrending: true,
    isPopular: true,
    hasSub: true,
    hasDub: true,
    trailerUrl: 'https://www.youtube.com/embed/qgQunxD0qSk',
    episodes: Array.from({ length: 28 }, (_, i) => ({
      id: `frieren-ep-${i + 1}`,
      number: i + 1,
      title: `Episode ${i + 1}: ${i === 0 ? 'The Journey’s End' : i === 1 ? 'It Didn’t Have to Be Magic' : `Magic and Memories - Part ${i - 1}`}`,
      thumbnail: 'https://images.unsplash.com/photo-1563089145-599997674d42?w=500&q=80',
      duration: '24m',
      isFiller: false,
      isDubAvailable: true
    })),
    characters: [
      { id: '1', name: 'Frieren', role: 'Main', image: 'https://images.unsplash.com/photo-1563089145-599997674d42?w=200&q=80', voiceActor: { name: 'Atsumi Tanezaki', language: 'Japanese' } },
      { id: '2', name: 'Fern', role: 'Main', image: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=200&q=80', voiceActor: { name: 'Kana Ichinose', language: 'Japanese' } }
    ],
    recommendations: []
  },
  {
    id: 'demon-slayer-hashira-training',
    malId: 55988,
    title: 'Demon Slayer: Kimetsu no Yaiba Hashira Training Arc',
    englishTitle: 'Demon Slayer: Hashira Training Arc',
    titleJapanese: '鬼滅の刃 柱稽古編',
    poster: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800&q=80',
    banner: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=1600&q=80',
    synopsis: 'Tanjiro and the Demon Slayer Corps prepare for the ultimate battle against Muzan Kibutsuji through rigorous training led by the elite Hashiras.',
    genres: ['Action', 'Fantasy', 'Supernatural', 'Shonen'],
    score: 8.5,
    status: 'Finished Airing',
    totalEpisodes: 8,
    releaseYear: 2024,
    season: 'SPRING',
    studio: 'ufotable',
    rating: 'R - 17+',
    type: 'TV',
    duration: '24 min per ep',
    isTrending: true,
    isPopular: true,
    hasSub: true,
    hasDub: true,
    episodes: Array.from({ length: 8 }, (_, i) => ({
      id: `ds-ep-${i + 1}`,
      number: i + 1,
      title: `Episode ${i + 1}: Hashira Training Part ${i + 1}`,
      thumbnail: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=500&q=80',
      duration: '24m',
      isFiller: false,
      isDubAvailable: true
    })),
    characters: [],
    recommendations: []
  },
  {
    id: 'one-piece-egghead-arc',
    malId: 21,
    title: 'One Piece: Egghead Arc',
    englishTitle: 'One Piece',
    titleJapanese: 'ONE PIECE エッグヘッド編',
    poster: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=800&q=80',
    banner: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=1600&q=80',
    synopsis: 'Luffy and the Straw Hat Pirates arrive at Egghead Island, the futuristic land of science ruled by Dr. Vegapunk, triggering a confrontation with the World Government.',
    genres: ['Action', 'Adventure', 'Fantasy', 'Shonen'],
    score: 8.9,
    status: 'Currently Airing',
    totalEpisodes: 1120,
    currentEpisode: 1118,
    releaseYear: 1999,
    studio: 'Toei Animation',
    rating: 'PG-13',
    type: 'TV',
    duration: '24 min per ep',
    isTrending: true,
    isPopular: true,
    hasSub: true,
    hasDub: true,
    episodes: Array.from({ length: 30 }, (_, i) => ({
      id: `op-ep-${1089 + i}`,
      number: 1089 + i,
      title: `Episode ${1089 + i}: Entering Egghead Island Part ${i + 1}`,
      thumbnail: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=500&q=80',
      duration: '24m',
      isFiller: false,
      isDubAvailable: true
    })),
    characters: [],
    recommendations: []
  },
  {
    id: 'dandadan',
    malId: 57334,
    title: 'Dandadan',
    englishTitle: 'Dandadan',
    titleJapanese: 'ダンダダン',
    poster: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&q=80',
    banner: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1600&q=80',
    synopsis: 'High school student Momo Ayase believes in ghosts, while her classmate Okarun believes in aliens. After testing each other’s claims in haunted locations, both discover that ghosts and aliens are undeniably real.',
    genres: ['Action', 'Comedy', 'Supernatural', 'Sci-Fi'],
    score: 8.7,
    status: 'Finished Airing',
    totalEpisodes: 12,
    releaseYear: 2024,
    season: 'FALL',
    studio: 'Science SARU',
    rating: 'R - 17+',
    type: 'TV',
    duration: '24 min per ep',
    isTrending: true,
    isPopular: true,
    hasSub: true,
    hasDub: true,
    episodes: Array.from({ length: 12 }, (_, i) => ({
      id: `ddd-ep-${i + 1}`,
      number: i + 1,
      title: `Episode ${i + 1}: ${i === 0 ? 'That’s How Love Begins, Ya Know!' : `Occult Madness Part ${i}`}`,
      thumbnail: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=500&q=80',
      duration: '24m'
    })),
    characters: [],
    recommendations: []
  }
];

// Maps anime IDs to their MAL IDs for embed lookups
const MAL_ID_MAP: Record<string, number> = {
  'solo-leveling-season-2': 58567,
  'jujutsu-kaisen-season-2': 51009,
  'frieren-beyond-journeys-end': 52991,
  'demon-slayer-hashira-training': 55988,
  'one-piece-egghead-arc': 21,
  'dandadan': 57334,
};

function getMalId(animeId: string): number {
  if (MAL_ID_MAP[animeId]) return MAL_ID_MAP[animeId];
  // If animeId is a numeric AniList ID, use it directly
  const num = parseInt(animeId, 10);
  return isNaN(num) ? 0 : num;
}

// Wraps an embed URL through the local proxy to bypass X-Frame-Options blocks
function proxyUrl(embedUrl: string): string {
  return `/api/proxy?url=${encodeURIComponent(embedUrl)}`;
}

export function generateServerSources(animeId: string, episodeNum: number, isDub: boolean = false): ServerSource[] {
  const malId  = getMalId(animeId);
  const dubStr = isDub ? 'dub' : 'sub';
  const servers: ServerSource[] = [];

  // ── Tier 1: Drop-in iframes — confirmed active, no proxy needed ──────────

  // 1. MegaPlay (megaplay.buzz) — AniList + MAL, sub/dub
  //    Format: /stream/ani/{anilist_id}/{ep}/{sub|dub}
  //    or:     /stream/mal/{mal_id}/{ep}/{sub|dub}
  const aniId = !isNaN(parseInt(animeId)) ? animeId : (malId ? String(malId) : animeId);
  servers.push({
    id: 'meg-megaplay',
    name: 'Vidstream',
    quality: '1080p',
    type: 'iframe',
    url: malId
      ? `https://megaplay.buzz/stream/mal/${malId}/${episodeNum}/${dubStr}`
      : `https://megaplay.buzz/stream/ani/${aniId}/${episodeNum}/${dubStr}`,
    isSub: !isDub, isDub, priority: 1,
  });

  // 2. VidPlus (vidplus.to) — AniList ID, sub/dub
  //    Format: /embed/anime/{anilist_id}/{ep}?dub={true|false}
  servers.push({
    id: 'vidplus',
    name: 'HD',
    quality: '1080p HD',
    type: 'iframe',
    url: `https://player.vidplus.to/embed/anime/${aniId}/${episodeNum}?dub=${isDub}`,
    isSub: !isDub, isDub, priority: 2,
  });

  // 3. MegaPlay backup with AniList ID explicitly
  if (malId) {
    servers.push({
      id: 'meg-anilist',
      name: 'Vidstream 2',
      quality: '1080p',
      type: 'iframe',
      url: `https://megaplay.buzz/stream/ani/${aniId}/${episodeNum}/${dubStr}`,
      isSub: !isDub, isDub, priority: 3,
    });
  }

  // 4. embed.su — MAL ID
  if (malId) {
    servers.push({
      id: 'ryu-embedsu',
      name: 'HD 2',
      quality: '1080p',
      type: 'iframe',
      url: `https://embed.su/embed/anime/${malId}/${episodeNum}`,
      isSub: !isDub, isDub, priority: 4,
    });
  }

  // 5. 2embed — MAL ID
  if (malId) {
    servers.push({
      id: 'meg-2embed',
      name: 'Vidstream 3',
      quality: '1080p',
      type: 'iframe',
      url: `https://www.2embed.skin/embedanime/${malId}/${episodeNum}`,
      isSub: !isDub, isDub, priority: 5,
    });
  }

  return servers;
}
