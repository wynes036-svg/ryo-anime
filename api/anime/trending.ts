import type { VercelRequest, VercelResponse } from '@vercel/node';
import { SAMPLE_ANIME_LIST } from '../../src/data/animeDatabase';

export default async function handler(_req: VercelRequest, res: VercelResponse) {
  try {
    const query = `query{Page(page:1,perPage:12){media(type:ANIME,sort:TRENDING_DESC){id idMal title{romaji english native}coverImage{extraLarge large}bannerImage description genres averageScore status episodes seasonYear season studios(isMain:true){nodes{name}}format duration}}}`;
    const r = await fetch('https://graphql.anilist.co', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query }),
    });
    if (r.ok) {
      const data = await r.json();
      const list: any[] = data?.data?.Page?.media || [];
      if (list.length > 0) {
        return res.json({ success: true, data: list.map(fmt) });
      }
    }
  } catch (e) { console.warn(e); }
  const trending = SAMPLE_ANIME_LIST.filter(a => a.isTrending);
  return res.json({ success: true, data: trending.length ? trending : SAMPLE_ANIME_LIST });
}

function fmt(m: any) {
  return {
    id: String(m.id), malId: m.idMal, aniListId: m.id,
    title: m.title.english || m.title.romaji,
    englishTitle: m.title.english, titleJapanese: m.title.native,
    poster: m.coverImage.extraLarge || m.coverImage.large,
    banner: m.bannerImage || m.coverImage.extraLarge,
    synopsis: (m.description || '').replace(/<[^>]*>?/gm, ''),
    genres: m.genres || ['Action'],
    score: m.averageScore ? Math.round(m.averageScore) / 10 : 8.5,
    status: m.status === 'RELEASING' ? 'Currently Airing' : 'Finished Airing',
    totalEpisodes: m.episodes || 12, releaseYear: m.seasonYear || 2024,
    season: m.season, studio: m.studios?.nodes?.[0]?.name || 'Animation Studio',
    type: m.format === 'MOVIE' ? 'Movie' : 'TV',
    duration: m.duration ? `${m.duration}m` : '24m',
    isTrending: true, isPopular: true, hasSub: true, hasDub: true,
  };
}
