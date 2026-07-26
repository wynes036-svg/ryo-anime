import express, { Request, Response } from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { SAMPLE_ANIME_LIST, generateServerSources } from './src/data/animeDatabase';

async function startServer() {
  const app = express();
  const PORT = process.env.PORT ? parseInt(process.env.PORT) : 3000;

  app.use(express.json());

  // API Routes
  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ status: 'ok', serverTime: new Date().toISOString() });
  });

  // Trending Anime
  app.get('/api/anime/trending', async (_req: Request, res: Response) => {
    try {
      const query = `
        query {
          Page(page: 1, perPage: 12) {
            media(type: ANIME, sort: TRENDING_DESC) {
              id
              idMal
              title { romaji english native }
              coverImage { extraLarge large }
              bannerImage
              description
              genres
              averageScore
              status
              episodes
              seasonYear
              season
              studios(isMain: true) { nodes { name } }
              format
              duration
            }
          }
        }
      `;

      const aniListRes = await fetch('https://graphql.anilist.co', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ query }),
      });

      if (aniListRes.ok) {
        const data = await aniListRes.json();
        const mediaList: any[] = data?.data?.Page?.media || [];

        if (mediaList.length > 0) {
          const formatted = mediaList.map((m: any) => ({
            id: String(m.id),
            malId: m.idMal,
            aniListId: m.id,
            title: m.title.english || m.title.romaji,
            englishTitle: m.title.english,
            titleJapanese: m.title.native,
            poster: m.coverImage.extraLarge || m.coverImage.large,
            banner: m.bannerImage || m.coverImage.extraLarge,
            synopsis: (m.description || '').replace(/<[^>]*>?/gm, ''),
            genres: m.genres || ['Action'],
            score: m.averageScore ? Math.round(m.averageScore) / 10 : 8.5,
            status: m.status === 'RELEASING' ? 'Currently Airing' : 'Finished Airing',
            totalEpisodes: m.episodes || 12,
            releaseYear: m.seasonYear || 2024,
            season: m.season,
            studio: m.studios?.nodes?.[0]?.name || 'Animation Studio',
            type: m.format === 'MOVIE' ? 'Movie' : 'TV',
            duration: m.duration ? `${m.duration}m` : '24m',
            isTrending: true,
            isPopular: true,
            hasSub: true,
            hasDub: true,
          }));
          return res.json({ success: true, data: formatted });
        }
      }
    } catch (err) {
      console.warn('AniList trending fetch failed, using fallback:', err);
    }

    const trending = SAMPLE_ANIME_LIST.filter(a => a.isTrending);
    return res.json({ success: true, data: trending.length ? trending : SAMPLE_ANIME_LIST });
  });

  // Popular Anime
  app.get('/api/anime/popular', async (_req: Request, res: Response) => {
    try {
      const query = `
        query {
          Page(page: 1, perPage: 16) {
            media(type: ANIME, sort: POPULARITY_DESC) {
              id idMal
              title { romaji english native }
              coverImage { extraLarge large }
              bannerImage description genres averageScore status episodes seasonYear format
            }
          }
        }
      `;

      const aniListRes = await fetch('https://graphql.anilist.co', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query }),
      });

      if (aniListRes.ok) {
        const data = await aniListRes.json();
        const mediaList: any[] = data?.data?.Page?.media || [];
        if (mediaList.length > 0) {
          const formatted = mediaList.map((m: any) => ({
            id: String(m.id),
            malId: m.idMal,
            aniListId: m.id,
            title: m.title.english || m.title.romaji,
            englishTitle: m.title.english,
            titleJapanese: m.title.native,
            poster: m.coverImage.extraLarge || m.coverImage.large,
            banner: m.bannerImage || m.coverImage.extraLarge,
            synopsis: (m.description || '').replace(/<[^>]*>?/gm, ''),
            genres: m.genres || ['Action'],
            score: m.averageScore ? Math.round(m.averageScore) / 10 : 8.5,
            status: m.status === 'RELEASING' ? 'Currently Airing' : 'Finished Airing',
            totalEpisodes: m.episodes || 12,
            releaseYear: m.seasonYear || 2024,
            type: m.format === 'MOVIE' ? 'Movie' : 'TV',
            isPopular: true,
            hasSub: true,
            hasDub: true,
          }));
          return res.json({ success: true, data: formatted });
        }
      }
    } catch (e) {
      console.warn('AniList popular fetch error:', e);
    }

    return res.json({ success: true, data: SAMPLE_ANIME_LIST });
  });

  // Anime Search & Filtering
  app.get('/api/anime/search', async (req: Request, res: Response) => {
    const { q, genre, page = '1' } = req.query;

    try {
      const searchGql = `
        query ($search: String, $genre: String, $page: Int) {
          Page(page: $page, perPage: 20) {
            media(type: ANIME, search: $search, genre: $genre, sort: POPULARITY_DESC) {
              id idMal
              title { romaji english native }
              coverImage { extraLarge large }
              bannerImage description genres averageScore status episodes seasonYear format
            }
          }
        }
      `;

      const variables: Record<string, any> = { page: parseInt(page as string, 10) || 1 };
      if (q && String(q).trim().length > 0) variables.search = String(q).trim();
      if (genre && genre !== 'All') variables.genre = genre;

      const response = await fetch('https://graphql.anilist.co', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: searchGql, variables }),
      });

      if (response.ok) {
        const result = await response.json();
        const items: any[] = result?.data?.Page?.media || [];
        if (items.length > 0) {
          const formatted = items.map((m: any) => ({
            id: String(m.id),
            malId: m.idMal,
            aniListId: m.id,
            title: m.title.english || m.title.romaji,
            englishTitle: m.title.english,
            titleJapanese: m.title.native,
            poster: m.coverImage.extraLarge || m.coverImage.large,
            banner: m.bannerImage || m.coverImage.extraLarge,
            synopsis: (m.description || '').replace(/<[^>]*>?/gm, ''),
            genres: m.genres || [],
            score: m.averageScore ? Math.round(m.averageScore) / 10 : 8.0,
            status: m.status === 'RELEASING' ? 'Currently Airing' : 'Finished Airing',
            totalEpisodes: m.episodes || 12,
            releaseYear: m.seasonYear || 2024,
            type: m.format === 'MOVIE' ? 'Movie' : 'TV',
            hasSub: true,
            hasDub: true,
          }));
          return res.json({ success: true, data: formatted });
        }
      }
    } catch (e) {
      console.warn('Search API error:', e);
    }

    // Local filter fallback
    let results = [...SAMPLE_ANIME_LIST];
    if (q) {
      const searchTerm = String(q).toLowerCase();
      results = results.filter(
        a =>
          a.title.toLowerCase().includes(searchTerm) ||
          (a.englishTitle && a.englishTitle.toLowerCase().includes(searchTerm))
      );
    }
    if (genre && genre !== 'All') {
      results = results.filter(a => a.genres.includes(String(genre)));
    }
    return res.json({ success: true, data: results });
  });

  // Single Anime Details & Episode List
  app.get('/api/anime/details/:id', async (req: Request, res: Response) => {
    const { id } = req.params;

    const foundLocal = SAMPLE_ANIME_LIST.find(a => a.id === id);
    if (foundLocal) {
      return res.json({ success: true, data: foundLocal });
    }

    try {
      const detailGql = `
        query ($id: Int) {
          Media(id: $id, type: ANIME) {
            id idMal
            title { romaji english native }
            coverImage { extraLarge large }
            bannerImage description genres averageScore status episodes seasonYear season
            studios(isMain: true) { nodes { name } }
            format duration
            trailer { id site }
            characters(limit: 6) {
              nodes { id name { full } image { large } }
            }
          }
        }
      `;

      const numericId = parseInt(id, 10);
      if (!isNaN(numericId)) {
        const response = await fetch('https://graphql.anilist.co', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ query: detailGql, variables: { id: numericId } }),
        });

        if (response.ok) {
          const result = await response.json();
          const m = result?.data?.Media;
          if (m) {
            const epCount = m.episodes || 12;
            const episodeList = Array.from({ length: epCount }, (_, i) => ({
              id: `${m.id}-ep-${i + 1}`,
              number: i + 1,
              title: `Episode ${i + 1}`,
              thumbnail: m.bannerImage || m.coverImage.extraLarge,
              duration: m.duration ? `${m.duration}m` : '24m',
              isFiller: false,
              isDubAvailable: true
            }));

            const detail = {
              id: String(m.id),
              malId: m.idMal,
              aniListId: m.id,
              title: m.title.english || m.title.romaji,
              englishTitle: m.title.english,
              titleJapanese: m.title.native,
              poster: m.coverImage.extraLarge || m.coverImage.large,
              banner: m.bannerImage || m.coverImage.extraLarge,
              synopsis: (m.description || '').replace(/<[^>]*>?/gm, ''),
              genres: m.genres || [],
              score: m.averageScore ? Math.round(m.averageScore) / 10 : 8.5,
              status: m.status === 'RELEASING' ? 'Currently Airing' : 'Finished Airing',
              totalEpisodes: epCount,
              releaseYear: m.seasonYear || 2024,
              season: m.season,
              studio: m.studios?.nodes?.[0]?.name || 'Unknown Studio',
              type: m.format === 'MOVIE' ? 'Movie' : 'TV',
              duration: m.duration ? `${m.duration}m` : '24m',
              episodes: episodeList,
              characters: (m.characters?.nodes || []).map((c: any) => ({
                id: String(c.id),
                name: c.name.full,
                role: 'Main',
                image: c.image.large
              })),
              recommendations: SAMPLE_ANIME_LIST.slice(0, 4)
            };

            return res.json({ success: true, data: detail });
          }
        }
      }
    } catch (e) {
      console.warn('Anime details fetch error:', e);
    }

    return res.status(404).json({ success: false, message: 'Anime not found' });
  });

  // ── Stream proxy — strips X-Frame-Options so iframes load from localhost ──
  // Usage: /api/proxy?url=https://vidlink.pro/anime/123/1/sub
  app.get('/api/proxy', async (req: Request, res: Response) => {
    const target = req.query.url as string;
    if (!target || !target.startsWith('https://')) {
      return res.status(400).json({ error: 'Invalid url parameter' });
    }

    try {
      const upstream = await fetch(target, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/124 Safari/537.36',
          'Accept': 'text/html,application/xhtml+xml,*/*',
          'Accept-Language': 'en-US,en;q=0.9',
          'Referer': 'https://www.google.com/',
        },
      });

      // Forward content-type
      const ct = upstream.headers.get('content-type') || 'text/html';
      res.setHeader('Content-Type', ct);

      // Remove all frame-blocking headers
      res.removeHeader('X-Frame-Options');
      res.removeHeader('Content-Security-Policy');
      res.setHeader('X-Frame-Options', 'ALLOWALL');
      res.setHeader('Access-Control-Allow-Origin', '*');

      const body = await upstream.text();
      return res.send(body);
    } catch (err) {
      console.warn('Proxy error:', err);
      return res.status(502).json({ error: 'Upstream fetch failed' });
    }
  });
  app.get('/api/anime/servers/:animeId/:episodeNum', (req: Request, res: Response) => {
    const { animeId, episodeNum } = req.params;
    const isDub = req.query.dub === 'true';
    const num = parseInt(episodeNum, 10) || 1;

    const servers = generateServerSources(animeId, num, isDub);
    return res.json({ success: true, data: servers });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`RYO Anime server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
