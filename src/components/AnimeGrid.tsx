import React from 'react';
import { Anime } from '../types';
import { AnimeCard } from './AnimeCard';
import { ChevronRight } from 'lucide-react';

interface AnimeGridProps {
  title: string;
  icon?: string;
  animeList: Anime[];
  loading?: boolean;
  onSelectAnime: (anime: Anime) => void;
  onPlayEpisode: (anime: Anime, episodeNum: number) => void;
  onToggleBookmark?: (anime: Anime) => void;
  isBookmarked?: (animeId: string) => boolean;
  onViewMore?: () => void;
}

export const AnimeGrid: React.FC<AnimeGridProps> = ({
  title, animeList, loading = false,
  onSelectAnime, onPlayEpisode, onToggleBookmark, isBookmarked, onViewMore,
}) => {
  return (
    <section className="my-10">
      {/* Section header — Apple TV style: large title + "See All" link */}
      <div className="flex items-end justify-between mb-5">
        <h2 className="section-heading">{title}</h2>
        {onViewMore && (
          <button
            onClick={onViewMore}
            className="flex items-center gap-0.5 text-[13px] font-medium text-[#a1a1a6] hover:text-white transition-colors cursor-pointer mb-0.5"
          >
            See All <ChevronRight className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {loading ? (
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-7 gap-4">
          {Array.from({ length: 7 }).map((_, i) => (
            <div key={i} className="rounded-2xl aspect-[2/3] skeleton" />
          ))}
        </div>
      ) : animeList.length === 0 ? (
        <p className="text-[14px] text-[#6e6e73] py-8">No titles found.</p>
      ) : (
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-7 gap-4">
          {animeList.map(anime => (
            <AnimeCard
              key={anime.id}
              anime={anime}
              onSelect={onSelectAnime}
              onPlayEpisode={onPlayEpisode}
              onToggleBookmark={onToggleBookmark}
              isBookmarked={isBookmarked ? isBookmarked(anime.id) : false}
            />
          ))}
        </div>
      )}
    </section>
  );
};
