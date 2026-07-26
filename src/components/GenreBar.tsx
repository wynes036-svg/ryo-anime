import React from 'react';
import { POPULAR_GENRES } from '../data/animeDatabase';

interface GenreBarProps {
  selectedGenre: string;
  onSelectGenre: (genre: string) => void;
}

export const GenreBar: React.FC<GenreBarProps> = ({ selectedGenre, onSelectGenre }) => {
  return (
    <section className="py-4">
      <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
        {POPULAR_GENRES.map(genre => {
          const active = selectedGenre === genre || (genre === 'All' && !selectedGenre);
          return (
            <button
              key={genre}
              onClick={() => onSelectGenre(genre)}
              className={`shrink-0 px-4 py-1.5 rounded-full text-[13px] font-medium transition-all cursor-pointer ${
                active
                  ? 'bg-white text-black font-semibold'
                  : 'bg-[#1c1c1e] text-[#a1a1a6] hover:bg-[#2c2c2e] hover:text-white border border-white/[0.08]'
              }`}
            >
              {genre}
            </button>
          );
        })}
      </div>
    </section>
  );
};
