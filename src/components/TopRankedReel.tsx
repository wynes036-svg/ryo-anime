import React from 'react';
import { Anime } from '../types';
import { Play, Star, Flame, Trophy, Plus, Check } from 'lucide-react';

interface TopRankedReelProps {
  animeList: Anime[];
  onSelectAnime: (anime: Anime) => void;
  onPlayEpisode: (anime: Anime, episodeNum: number) => void;
  onToggleBookmark?: (anime: Anime) => void;
  isBookmarked?: (animeId: string) => boolean;
}

const KANJI_NUMBERS = ['壱', '弐', '参', '四', '五', '六', '七', '八', '九', '拾'];

export const TopRankedReel: React.FC<TopRankedReelProps> = ({
  animeList,
  onSelectAnime,
  onPlayEpisode,
  onToggleBookmark,
  isBookmarked,
}) => {
  if (!animeList || animeList.length === 0) return null;

  const top10 = animeList.slice(0, 10);

  return (
    <section className="my-12 relative">
      {/* Section Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-[#1c1c1e] border border-white/10 flex items-center justify-center text-white">
            <Trophy className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-black text-white tracking-wider uppercase font-mono">
                TOP 10 LEADERBOARD
              </h2>
              <span className="text-[10px] font-mono font-extrabold px-2 py-0.5 rounded-full bg-white/10 text-[#a1a1a6] border border-white/10 flex items-center gap-1">
                <Flame className="w-3 h-3 text-[#a1a1a6]" />
                <span>GLOBAL RANK</span>
              </span>
            </div>
            <p className="text-xs text-gray-400">Most watched series across all servers today</p>
          </div>
        </div>
      </div>

      {/* Horizontal Ranked Carousel */}
      <div className="flex items-center gap-6 overflow-x-auto pb-6 pt-2 snap-x custom-scrollbar">
        {top10.map((anime, index) => {
          const rank = index + 1;
          const kanji = KANJI_NUMBERS[index] || '拾';
          const isSaved = isBookmarked ? isBookmarked(anime.id) : false;

          return (
            <div
              key={anime.id}
              onClick={() => onSelectAnime(anime)}
      className="snap-start shrink-0 w-72 sm:w-80 group relative rounded-2xl bg-[#1c1c1e] border border-white/[0.07] hover:border-white/20 transition-all duration-300 overflow-hidden cursor-pointer flex flex-col shadow-2xl card-hover"
            >
              {/* Huge Background Rank Number */}
              <div className="absolute top-0 left-0 p-2 z-0 opacity-15 group-hover:opacity-30 transition-opacity pointer-events-none select-none flex flex-col">
                <span className="text-8xl font-black font-mono text-white tracking-tighter leading-none">
                  {rank < 10 ? `0${rank}` : rank}
                </span>
                <span className="text-3xl font-black text-[#3a3a3c] font-mono -mt-4 pl-1">
                  {kanji}
                </span>
              </div>

              {/* Poster Image Section */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-black/60 z-10">
                <img
                  src={anime.banner || anime.poster}
                  alt={anime.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                
                {/* Dark Vignette Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#050608] via-transparent to-black/60" />

                {/* Rank Badge Header */}
                <div className="absolute top-3 left-3 flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-white text-black font-black text-sm flex items-center justify-center shadow-lg font-mono">
                    #{rank}
                  </div>
                  <span className="text-[10px] font-mono font-bold text-gray-200 bg-black/80 px-2 py-1 rounded-lg border border-white/20 backdrop-blur-md">
                    {kanji} 位
                  </span>
                </div>

                {/* Score Badge */}
                <div className="absolute top-3 right-3 px-2.5 py-1 rounded-xl bg-black/80 border border-white/20 backdrop-blur-md flex items-center gap-1.5 text-xs font-bold text-white shadow-lg">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  <span>{anime.score}</span>
                </div>

                {/* Direct Play Hover Button */}
                <div className="absolute inset-0 bg-black/60 backdrop-blur-xs opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onPlayEpisode(anime, 1);
                    }}
                    className="px-4 py-2 rounded-full bg-white text-black font-semibold text-xs flex items-center gap-2 shadow-2xl hover:bg-gray-100 transition-all cursor-pointer"
                  >
                    <Play className="w-4 h-4 fill-current" />
                    <span>WATCH EP 1</span>
                  </button>

                  {onToggleBookmark && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleBookmark(anime);
                      }}
                      className="p-2 rounded-xl bg-black/80 text-white border border-white/30 hover:bg-white/20 transition-all cursor-pointer"
                      title={isSaved ? 'In Watchlist' : 'Add to Watchlist'}
                    >
                      {isSaved ? <Check className="w-4 h-4 text-green-400" /> : <Plus className="w-4 h-4" />}
                    </button>
                  )}
                </div>
              </div>

              {/* Title & Info Footer */}
              <div className="p-4 z-10 flex flex-col justify-between flex-1 gap-2">
                <div>
                  {anime.titleJapanese && (
                    <p className="text-[10px] text-[#6e6e73] font-mono font-bold truncate">
                      {anime.titleJapanese}
                    </p>
                  )}
                  <h3 className="text-sm font-extrabold text-white group-hover:text-[#a1a1a6] transition-colors line-clamp-1">
                    {anime.title}
                  </h3>
                </div>

                <div className="flex items-center justify-between text-[11px] text-gray-400 font-mono pt-2 border-t border-white/10">
                  <span>{anime.type || 'TV'} • {anime.totalEpisodes || 12} EPS</span>
                  <span className="text-gray-300 font-bold bg-white/10 px-2 py-0.5 rounded border border-white/10">
                    {anime.hasDub ? 'SUB & DUB' : 'SUBTITLE'}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
