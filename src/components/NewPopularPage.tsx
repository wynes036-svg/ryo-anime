import React, { useState } from 'react';
import { Anime } from '../types';
import { AnimeCard } from './AnimeCard';
import { Flame, Zap, Star, Clock } from 'lucide-react';

interface NewPopularPageProps {
  trending: Anime[];
  popular: Anime[];
  loading: boolean;
  onSelectAnime: (anime: Anime) => void;
  onPlayEpisode: (anime: Anime, episodeNum: number) => void;
  onToggleBookmark: (anime: Anime) => void;
  isBookmarked: (id: string) => boolean;
}

type Tab = 'trending' | 'popular' | 'airing' | 'top';

const TABS: { id: Tab; label: string; icon: React.ReactNode }[] = [
  { id: 'trending', label: 'Trending',        icon: <Zap className="w-4 h-4" />   },
  { id: 'popular',  label: 'Most Popular',    icon: <Flame className="w-4 h-4" /> },
  { id: 'top',      label: 'Top Rated',       icon: <Star className="w-4 h-4" />  },
  { id: 'airing',   label: 'Currently Airing', icon: <Clock className="w-4 h-4" />},
];

export const NewPopularPage: React.FC<NewPopularPageProps> = ({
  trending, popular, loading,
  onSelectAnime, onPlayEpisode, onToggleBookmark, isBookmarked,
}) => {
  const [tab, setTab] = useState<Tab>('trending');

  const getList = (): Anime[] => {
    switch (tab) {
      case 'trending': return trending;
      case 'popular':  return popular;
      case 'top':      return [...popular].sort((a, b) => b.score - a.score);
      case 'airing':   return [...trending, ...popular].filter(a => a.status === 'Currently Airing')
                              .filter((a, i, arr) => arr.findIndex(x => x.id === a.id) === i);
      default:         return trending;
    }
  };

  const list = getList();

  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-8 pt-10 pb-16">

      {/* Page header */}
      <div className="mb-8">
        <h1 className="text-[32px] font-black text-white tracking-[-0.02em]">New & Popular</h1>
        <p className="text-[14px] text-[#6e6e73] mt-1">What everyone's watching right now</p>
      </div>

      {/* Tab bar — Apple TV category pills */}
      <div className="flex gap-2 mb-8 overflow-x-auto pb-1 no-scrollbar">
        {TABS.map(t => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`shrink-0 flex items-center gap-2 px-5 py-2.5 rounded-full text-[14px] font-semibold transition-all cursor-pointer ${
              tab === t.id
                ? 'bg-white text-black'
                : 'bg-[#1c1c1e] text-[#a1a1a6] border border-white/[0.07] hover:text-white hover:bg-[#2c2c2e]'
            }`}
          >
            {t.icon}
            {t.label}
          </button>
        ))}
      </div>

      {/* Featured top item — Apple TV style big card for #1 */}
      {!loading && list.length > 0 && (
        <div
          className="relative w-full rounded-2xl overflow-hidden mb-10 cursor-pointer group"
          style={{ height: 340 }}
          onClick={() => onSelectAnime(list[0])}
        >
          <div
            className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-[1.02]"
            style={{ backgroundImage: `url(${list[0].banner || list[0].poster})` }}
          />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, #000 0%, rgba(0,0,0,0.5) 50%, transparent 100%)' }} />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, rgba(0,0,0,0.6) 0%, transparent 60%)' }} />

          {/* #1 badge */}
          <div className="absolute top-5 left-6 flex items-center gap-2">
            <span className="text-[11px] font-black text-[#6e6e73] uppercase tracking-widest">
              #{tab === 'top' ? 'Top Rated' : tab === 'airing' ? 'On Air' : tab === 'popular' ? 'Most Popular' : 'Trending'} #1
            </span>
          </div>

          <div className="absolute bottom-0 left-0 right-0 p-7">
            <h2 className="text-[26px] sm:text-[34px] font-black text-white tracking-[-0.02em] leading-tight mb-3 line-clamp-1">
              {list[0].title}
            </h2>
            <div className="flex items-center gap-3 mb-5 text-[13px] text-[#a1a1a6]">
              <span>{list[0].releaseYear}</span>
              <span className="w-1 h-1 rounded-full bg-[#6e6e73]" />
              <span>{list[0].type || 'TV'}</span>
              <span className="w-1 h-1 rounded-full bg-[#6e6e73]" />
              <span className="flex items-center gap-1">
                <Star className="w-3 h-3 fill-white text-white" />
                {list[0].score}
              </span>
            </div>
            <div className="flex gap-3">
              <button
                onClick={(e) => { e.stopPropagation(); onPlayEpisode(list[0], 1); }}
                className="btn-primary px-6 py-2.5 text-[14px] flex items-center gap-2 cursor-pointer"
              >
                <span>▶</span> Watch Now
              </button>
              <button
                onClick={(e) => { e.stopPropagation(); onToggleBookmark(list[0]); }}
                className={`px-5 py-2.5 rounded-full text-[14px] font-semibold border cursor-pointer transition-all ${
                  isBookmarked(list[0].id)
                    ? 'bg-white text-black border-white'
                    : 'btn-secondary'
                }`}
              >
                {isBookmarked(list[0].id) ? '✓ In My List' : '+ My List'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Rest of list as ranked rows */}
      {loading ? (
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-7 gap-4">
          {Array.from({ length: 14 }).map((_, i) => (
            <div key={i} className="rounded-2xl aspect-[2/3] skeleton" />
          ))}
        </div>
      ) : (
        <>
          {/* Ranked list rows — like Apple TV's Top 10 */}
          <div className="space-y-3 mb-10">
            {list.slice(1, 11).map((anime, i) => (
              <RankedRow
                key={anime.id}
                rank={i + 2}
                anime={anime}
                onSelect={onSelectAnime}
                onPlay={onPlayEpisode}
                onBookmark={onToggleBookmark}
                saved={isBookmarked(anime.id)}
              />
            ))}
          </div>

          {/* Remaining as grid */}
          {list.length > 11 && (
            <>
              <h3 className="section-heading mb-5 text-[20px]">More to Explore</h3>
              <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-7 gap-4">
                {list.slice(11).map(anime => (
                  <AnimeCard
                    key={anime.id}
                    anime={anime}
                    onSelect={onSelectAnime}
                    onPlayEpisode={onPlayEpisode}
                    onToggleBookmark={onToggleBookmark}
                    isBookmarked={isBookmarked(anime.id)}
                  />
                ))}
              </div>
            </>
          )}
        </>
      )}
    </div>
  );
};

/* Ranked row component */
const RankedRow: React.FC<{
  rank: number;
  anime: Anime;
  onSelect: (a: Anime) => void;
  onPlay: (a: Anime, ep: number) => void;
  onBookmark: (a: Anime) => void;
  saved: boolean;
}> = ({ rank, anime, onSelect, onPlay, onBookmark, saved }) => (
  <div
    onClick={() => onSelect(anime)}
    className="group flex items-center gap-5 p-4 rounded-2xl bg-[#111111] border border-white/[0.06] hover:border-white/15 hover:bg-[#1a1a1a] transition-all cursor-pointer"
  >
    {/* Rank number */}
    <span className="text-[28px] font-black text-[#3a3a3c] w-9 text-center shrink-0 group-hover:text-[#6e6e73] transition-colors tabular-nums">
      {rank}
    </span>

    {/* Thumbnail */}
    <div className="relative w-20 aspect-video rounded-xl overflow-hidden bg-[#1c1c1e] shrink-0">
      <img
        src={anime.banner || anime.poster}
        alt={anime.title}
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-400"
      />
    </div>

    {/* Info */}
    <div className="flex-1 min-w-0">
      <h3 className="text-[15px] font-semibold text-white group-hover:text-white truncate tracking-[-0.01em]">
        {anime.title}
      </h3>
      <p className="text-[12px] text-[#6e6e73] mt-0.5 flex items-center gap-2">
        <span>{anime.releaseYear}</span>
        <span className="w-1 h-1 rounded-full bg-[#3a3a3c] inline-block" />
        <span>{anime.type || 'TV'}</span>
        <span className="w-1 h-1 rounded-full bg-[#3a3a3c] inline-block" />
        <span className="flex items-center gap-0.5">
          <Star className="w-2.5 h-2.5 fill-[#a1a1a6] text-[#a1a1a6]" />
          {anime.score}
        </span>
      </p>
    </div>

    {/* Actions — appear on hover */}
    <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
      <button
        onClick={(e) => { e.stopPropagation(); onPlay(anime, 1); }}
        className="w-9 h-9 rounded-full bg-white flex items-center justify-center text-black hover:bg-gray-200 transition-colors cursor-pointer shadow-lg"
      >
        <span className="text-[12px] ml-0.5">▶</span>
      </button>
      <button
        onClick={(e) => { e.stopPropagation(); onBookmark(anime); }}
        className={`w-9 h-9 rounded-full border flex items-center justify-center transition-all cursor-pointer text-sm ${
          saved
            ? 'bg-white text-black border-white'
            : 'bg-transparent text-[#a1a1a6] border-white/20 hover:text-white hover:border-white/40'
        }`}
      >
        {saved ? '✓' : '+'}
      </button>
    </div>
  </div>
);
