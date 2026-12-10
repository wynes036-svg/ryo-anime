import type { VercelRequest, VercelResponse } from '@vercel/node';
import { SAMPLE_ANIME_LIST } from '../../src/data/animeDatabase';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  const { q, genre, page = '1' } = req.query;
  try {
    const gql = `query($search:String,$genre:String,$page:Int){Page(page:$page,perPage:20){media(type:ANIME,search:$search,genre:$genre,sort:POPULARITY_DESC){id idMal title{romaji english native}coverImage{extraLarge large}bannerImage description genres averageScore status episodes seasonYear format}}}`;
    const vars: any = { page: parseInt(page as string, 10) || 1 };
    if (q && String(q).trim()) vars.search = String(q).trim();
    if (genre && genre !== 'All') vars.genre = genre;
    const r = await fetch('https://graphql.anilist.co', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query: gql, variables: vars }),
    });
    if (r.ok) {
      const data = await r.json();
      const list: any[] = data?.data?.Page?.media || [];
      if (list.length > 0) {
        return res.json({ success: true, data: list.map(fmt) });
      }
    }
  } catch (e) { console.warn(e); }

  let results = [...SAMPLE_ANIME_LIST];
  if (q) { const s = String(q).toLowerCase(); results = results.filter(a => a.title.toLowerCase().includes(s)); }
  if (genre && genre !== 'All') results = results.filter(a => a.genres.includes(String(genre)));
  return res.json({ success: true, data: results });
}

function fmt(m: any) {
  return {
    id: String(m.id), malId: m.idMal, aniListId: m.id,
    title: m.title.english || m.title.romaji,
    englishTitle: m.title.english, titleJapanese: m.title.native,
    poster: m.coverImage.extraLarge || m.coverImage.large,
    banner: m.bannerImage || m.coverImage.extraLarge,
    synopsis: (m.description || '').replace(/<[^>]*>?/gm, ''),
    genres: m.genres || [],
    score: m.averageScore ? Math.round(m.averageScore) / 10 : 8.0,
    status: m.status === 'RELEASING' ? 'Currently Airing' : 'Finished Airing',
    totalEpisodes: m.episodes || 12, releaseYear: m.seasonYear || 2024,
    type: m.format === 'MOVIE' ? 'Movie' : 'TV', hasSub: true, hasDub: true,
  };
}
