import type { VercelRequest, VercelResponse } from '@vercel/node';
import { generateServerSources } from '../../../../src/data/animeDatabase';

export default function handler(req: VercelRequest, res: VercelResponse) {
  const { animeId, episodeNum } = req.query;
  const isDub = req.query.dub === 'true';
  const num = parseInt(String(episodeNum), 10) || 1;
  const servers = generateServerSources(String(animeId), num, isDub);
  return res.json({ success: true, data: servers });
}
