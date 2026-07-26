import React from 'react';
import { Anime } from '../types';
import { Play, Plus, Check } from 'lucide-react';

interface AnimeCardProps {
  anime: Anime;
  onSelect: (anime: Anime) => void;
  onPlayEpisode: (anime: Anime, episodeNum: number) => void;
  onToggleBookmark?: (anime: Anime) => void;
  isBookmarked?: boolean;
}

export const AnimeCard: React.FC<AnimeCardProps> = ({
  anime, onSelect, onPlayEpisode, onToggleBookmark, isBookmarked = false,
}) => {
  return (
    <div
      onClick={() => onSelect(anime)}
      className="group relative flex flex-col cursor-pointer"
    >
      {/* Poster container — Apple TV uses rounded-2xl */}
      <div className="relative aspect-[2/3] w-full rounded-2xl overflow-hidden bg-[#1c1c1e] card-hover border border-white/[0.05] group-hover:border-white/[0.15]">
        <img
          src={anime.poster}
          alt={anime.title}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          onError={(e) => {
            (e.target as HTMLImageElement).src =
              'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=800&q=80';
          }}
        />

        {/* Very subtle bottom vignette */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Hover play button — centered, Apple style */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-250 z-20">
          <button
            onClick={(e) => { e.stopPropagation(); onPlayEpisode(anime, 1); }}
            className="w-14 h-14 rounded-full bg-white/90 backdrop-blur-sm text-black flex items-center justify-center shadow-2xl hover:bg-white hover:scale-110 transition-all cursor-pointer"
          >
            <Play className="w-5 h-5 fill-black text-black ml-0.5" />
          </button>
        </div>

        {/* Add to list — top right on hover */}
        {onToggleBookmark && (
          <button
            onClick={(e) => { e.stopPropagation(); onToggleBookmark(anime); }}
            className={`absolute top-2 right-2 w-7 h-7 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all cursor-pointer z-20 ${
              isBookmarked
                ? 'bg-white text-black'
                : 'bg-black/60 backdrop-blur-sm text-white border border-white/20 hover:bg-white/20'
            }`}
          >
            {isBookmarked ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
          </button>
        )}

        {/* Airing badge */}
        {anime.status === 'Currently Airing' && (
          <div className="absolute top-2 left-2 z-10 flex items-center gap-1 bg-black/70 backdrop-blur-sm px-2 py-0.5 rounded-full border border-white/10">
            <span className="w-1 h-1 rounded-full bg-white animate-live inline-block" />
            <span className="text-[9px] font-semibold text-white uppercase tracking-wide">Live</span>
          </div>
        )}

        {/* DUB badge */}
        {anime.hasDub && (
          <div className="absolute bottom-2 left-2 z-10 bg-black/70 backdrop-blur-sm px-1.5 py-0.5 rounded border border-white/10">
            <span className="text-[9px] font-bold text-[#a1a1a6] uppercase tracking-wide">DUB</span>
          </div>
        )}
      </div>

      {/* Title below card — like Apple TV */}
      <div className="mt-2 px-0.5">
        <h3 className="text-[13px] font-semibold text-[#f5f5f7] group-hover:text-white transition-colors line-clamp-2 leading-snug tracking-[-0.01em]">
          {anime.title}
        </h3>
        <p className="text-[11px] text-[#6e6e73] mt-0.5">
          {anime.releaseYear} · {anime.type || 'TV'}
        </p>
      </div>
    </div>
  );
};
