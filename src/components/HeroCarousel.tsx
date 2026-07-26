import React, { useState, useEffect } from 'react';
import { Anime } from '../types';
import { Play, Plus, Check, Info } from 'lucide-react';

interface HeroCarouselProps {
  animeList: Anime[];
  onPlayEpisode: (anime: Anime, episodeNum: number) => void;
  onSelectAnime: (anime: Anime) => void;
  onToggleBookmark: (anime: Anime) => void;
  isBookmarked: (animeId: string) => boolean;
}

export const HeroCarousel: React.FC<HeroCarouselProps> = ({
  animeList, onPlayEpisode, onSelectAnime, onToggleBookmark, isBookmarked,
}) => {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    if (!animeList.length) return;
    const t = setInterval(() => setIdx(p => (p + 1) % animeList.length), 8000);
    return () => clearInterval(t);
  }, [animeList.length]);

  if (!animeList.length) return null;

  const anime = animeList[idx];
  const saved = isBookmarked(anime.id);

  return (
    <div className="relative w-full overflow-hidden" style={{ height: '100vh', marginTop: '-56px' }}>

      {/* Full-bleed background */}
      <div
        key={anime.id}
        className="absolute inset-0 bg-cover bg-center transition-all duration-1000"
        style={{ backgroundImage: `url(${anime.banner || anime.poster})` }}
      />

      {/* Gradients — heavy bottom fade into black, subtle left fade */}
      <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, #000 0%, #000 5%, rgba(0,0,0,0.6) 40%, rgba(0,0,0,0.2) 70%, rgba(0,0,0,0.4) 100%)' }} />
      <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.3) 50%, transparent 75%)' }} />

      {/* Content pinned to bottom-left */}
      <div className="absolute bottom-0 left-0 right-0 px-8 sm:px-12 lg:px-16 pb-14 sm:pb-20">

        {/* Status tag */}
        {anime.status === 'Currently Airing' && (
          <div className="flex items-center gap-1.5 mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-white animate-live inline-block" />
            <span className="text-[13px] font-semibold text-[#a1a1a6] tracking-wide uppercase">Simulcast</span>
          </div>
        )}

        {/* Title — Apple uses very large, light-weight SF Pro */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black text-white tracking-[-0.03em] leading-[0.92] max-w-4xl mb-4 drop-shadow-2xl line-clamp-2">
          {anime.title}
        </h1>

        {/* Metadata row */}
        <div className="flex items-center gap-3 mb-4 text-[13px] text-[#a1a1a6] font-medium">
          <span>{anime.releaseYear}</span>
          <span className="w-1 h-1 rounded-full bg-[#6e6e73] inline-block" />
          <span>{anime.type || 'TV Series'}</span>
          <span className="w-1 h-1 rounded-full bg-[#6e6e73] inline-block" />
          <span>{anime.totalEpisodes} Episodes</span>
          {anime.hasDub && (
            <>
              <span className="w-1 h-1 rounded-full bg-[#6e6e73] inline-block" />
              <span>Sub & Dub</span>
            </>
          )}
        </div>

        {/* Genres */}
        <p className="text-[14px] text-[#6e6e73] mb-5 max-w-xl line-clamp-1">
          {anime.genres.slice(0, 5).join('  ·  ')}
        </p>

        {/* Apple TV style CTA buttons */}
        <div className="flex items-center gap-3 flex-wrap">
          <button
            onClick={() => onPlayEpisode(anime, 1)}
            className="btn-primary px-7 py-3 text-[15px] flex items-center gap-2.5 cursor-pointer shadow-2xl"
          >
            <Play className="w-4 h-4 fill-black text-black" />
            Watch Now
          </button>

          <button
            onClick={() => onSelectAnime(anime)}
            className="btn-secondary px-6 py-3 text-[15px] flex items-center gap-2 cursor-pointer"
          >
            <Info className="w-4 h-4" />
            More Info
          </button>

          <button
            onClick={() => onToggleBookmark(anime)}
            className={`w-12 h-12 rounded-full flex items-center justify-center cursor-pointer transition-all border ${
              saved
                ? 'bg-white text-black border-white'
                : 'bg-white/10 border-white/20 text-white hover:bg-white/20'
            }`}
          >
            {saved ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
          </button>
        </div>

        {/* Dot indicators — tiny, Apple style */}
        <div className="flex items-center gap-1.5 mt-8">
          {animeList.map((_, i) => (
            <button
              key={i}
              onClick={() => setIdx(i)}
              className={`rounded-full transition-all duration-300 cursor-pointer ${
                i === idx
                  ? 'w-4 h-1 bg-white'
                  : 'w-1 h-1 bg-white/30 hover:bg-white/60'
              }`}
            />
          ))}
        </div>

      </div>
    </div>
  );
};
