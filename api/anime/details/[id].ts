import type { VercelRequest, VercelResponse } from '@vercel/node';
import { SAMPLE_ANIME_LIST } from '../../../src/data/animeDatabase';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  const { id } = req.query;
  const idStr = String(id);

  const local = SAMPLE_ANIME_LIST.find(a => a.id === idStr);
  if (local) return res.json({ success: true, data: local });

  try {
    const gql = `query($id:Int){Media(id:$id,type:ANIME){id idMal title{romaji english native}coverImage{extraLarge large}bannerImage description genres averageScore status episodes seasonYear season studios(isMain:true){nodes{name}}format duration characters(limit:6){nodes{id name{full}image{large}}}}}`;
    const numId = parseInt(idStr, 10);
    if (!isNaN(numId)) {
      const r = await fetch('https://graphql.anilist.co', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: gql, variables: { id: numId } }),
      });
      if (r.ok) {
        const result = await r.json();
        const m = result?.data?.Media;
        if (m) {
          const epCount = m.episodes || 12;
          return res.json({
            success: true,
            data: {
              id: String(m.id), malId: m.idMal, aniListId: m.id,
              title: m.title.english || m.title.romaji,
              englishTitle: m.title.english, titleJapanese: m.title.native,
              poster: m.coverImage.extraLarge || m.coverImage.large,
              banner: m.bannerImage || m.coverImage.extraLarge,
              synopsis: (m.description || '').replace(/<[^>]*>?/gm, ''),
              genres: m.genres || [],
              score: m.averageScore ? Math.round(m.averageScore) / 10 : 8.5,
              status: m.status === 'RELEASING' ? 'Currently Airing' : 'Finished Airing',
              totalEpisodes: epCount, releaseYear: m.seasonYear || 2024,
              season: m.season, studio: m.studios?.nodes?.[0]?.name || 'Unknown Studio',
              type: m.format === 'MOVIE' ? 'Movie' : 'TV',
              duration: m.duration ? `${m.duration}m` : '24m',
              episodes: Array.from({ length: epCount }, (_, i) => ({
                id: `${m.id}-ep-${i+1}`, number: i+1, title: `Episode ${i+1}`,
                thumbnail: m.bannerImage || m.coverImage.extraLarge,
                duration: m.duration ? `${m.duration}m` : '24m',
                isFiller: false, isDubAvailable: true,
              })),
              characters: (m.characters?.nodes || []).map((c: any) => ({
                id: String(c.id), name: c.name.full, role: 'Main', image: c.image.large,
              })),
              recommendations: SAMPLE_ANIME_LIST.slice(0, 4),
            },
          });
        }
      }
    }
  } catch (e) { console.warn(e); }

  return res.status(404).json({ success: false, message: 'Anime not found' });
}
