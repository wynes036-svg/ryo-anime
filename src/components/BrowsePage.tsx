import React, { useState, useEffect } from 'react';
import { Anime } from '../types';
import { searchAnime } from '../services/animeService';
import { AnimeCard } from './AnimeCard';
import { POPULAR_GENRES } from '../data/animeDatabase';
import { Search, SlidersHorizontal } from 'lucide-react';

interface BrowsePageProps {
  onSelectAnime: (anime: Anime) => void;
  onPlayEpisode: (anime: Anime, episodeNum: number) => void;
  onToggleBookmark: (anime: Anime) => void;
  isBookmarked: (id: string) => boolean;
}

const TYPES = ['All', 'TV', 'Movie', 'OVA', 'Special'];
const YEARS = ['All', '2026', '2025', '2024', '2023', '2022', '2021', '2020', '2019', '2018'];
const SORTS = [
  { label: 'Popularity',  value: 'popularity' },
  { label: 'Trending',    value: 'trending'   },
  { label: 'Top Rated',   value: 'score'      },
  { label: 'Latest',      value: 'latest'     },
];

export const BrowsePage: React.FC<BrowsePageProps> = ({
  onSelectAnime, onPlayEpisode, onToggleBookmark, isBookmarked,
}) => {
  const [results, setResults]   = useState<Anime[]>([]);
  const [loading, setLoading]   = useState(false);
  const [query, setQuery]       = useState('');
  const [genre, setGenre]       = useState('All');
  const [type, setType]         = useState('All');
  const [year, setYear]         = useState('All');
  const [sort, setSort]         = useState('popularity');
  const [page, setPage]         = useState(1);

  useEffect(() => {
    let alive = true;
    setLoading(true);
    searchAnime(query, genre, page).then(data => {
      if (alive) { setResults(data); setLoading(false); }
    });
    return () => { alive = false; };
  }, [query, genre, page]);

  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-8 pt-10 pb-16">

      {/* Page title */}
      <div className="mb-8">
        <h1 className="text-[32px] font-black text-white tracking-[-0.02em]">Browse</h1>
        <p className="text-[14px] text-[#6e6e73] mt-1">Explore the full catalog</p>
      </div>

      {/* Search + filters row */}
      <div className="flex flex-col sm:flex-row gap-3 mb-8">
        {/* Search input */}
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6e6e73] pointer-events-none" />
          <input
            type="text"
            placeholder="Search titles, genres, studios…"
            value={query}
            onChange={e => { setQuery(e.target.value); setPage(1); }}
            className="w-full bg-[#1c1c1e] text-[14px] text-white placeholder-[#6e6e73] rounded-xl pl-11 pr-4 py-3 border border-white/[0.08] focus:border-white/25 focus:outline-none transition-all"
          />
        </div>

        {/* Type filter */}
        <FilterSelect label="Type" value={type} options={TYPES} onChange={v => { setType(v); setPage(1); }} />
        {/* Year filter */}
        <FilterSelect label="Year" value={year} options={YEARS} onChange={v => { setYear(v); setPage(1); }} />
        {/* Sort */}
        <FilterSelect label="Sort by" value={sort} options={SORTS.map(s => s.label)} onChange={v => {
          setSort(SORTS.find(s => s.label === v)?.value || 'popularity');
          setPage(1);
        }} />
      </div>

      {/* Genre pill row */}
      <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar mb-8">
        {POPULAR_GENRES.map(g => (
          <button
            key={g}
            onClick={() => { setGenre(g); setPage(1); }}
            className={`shrink-0 px-4 py-1.5 rounded-full text-[13px] font-medium transition-all cursor-pointer ${
              genre === g
                ? 'bg-white text-black font-semibold'
                : 'bg-[#1c1c1e] text-[#a1a1a6] border border-white/[0.07] hover:text-white hover:bg-[#2c2c2e]'
            }`}
          >
            {g}
          </button>
        ))}
      </div>

      {/* Results count */}
      {!loading && (
        <p className="text-[13px] text-[#6e6e73] mb-5">
          {results.length} {results.length === 1 ? 'title' : 'titles'}
          {genre !== 'All' ? ` in ${genre}` : ''}
          {query ? ` matching "${query}"` : ''}
        </p>
      )}

      {/* Grid */}
      {loading ? (
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-7 gap-4">
          {Array.from({ length: 14 }).map((_, i) => (
            <div key={i} className="rounded-2xl aspect-[2/3] skeleton" />
          ))}
        </div>
      ) : results.length === 0 ? (
        <div className="py-24 text-center">
          <SlidersHorizontal className="w-10 h-10 text-[#3a3a3c] mx-auto mb-4" />
          <p className="text-[16px] font-semibold text-[#6e6e73]">No results found</p>
          <p className="text-[13px] text-[#3a3a3c] mt-1">Try adjusting your filters</p>
        </div>
      ) : (
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-7 gap-4">
          {results.map(anime => (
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
      )}

      {/* Pagination */}
      {results.length > 0 && (
        <div className="flex items-center justify-center gap-3 mt-12">
          <PageBtn onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}>
            ← Previous
          </PageBtn>
          <span className="text-[13px] text-[#6e6e73] px-4">Page {page}</span>
          <PageBtn onClick={() => setPage(p => p + 1)} disabled={results.length < 10}>
            Next →
          </PageBtn>
        </div>
      )}
    </div>
  );
};

const FilterSelect: React.FC<{
  label: string; value: string; options: string[]; onChange: (v: string) => void;
}> = ({ label, value, options, onChange }) => (
  <select
    value={value}
    onChange={e => onChange(e.target.value)}
    className="bg-[#1c1c1e] text-[13px] text-white border border-white/[0.08] rounded-xl px-4 py-3 focus:outline-none focus:border-white/25 cursor-pointer appearance-none min-w-[110px] transition-all hover:border-white/15"
    title={label}
  >
    {options.map(o => <option key={o} value={o}>{o}</option>)}
  </select>
);

const PageBtn: React.FC<{ onClick: () => void; disabled: boolean; children: React.ReactNode }> = ({
  onClick, disabled, children,
}) => (
  <button
    onClick={onClick}
    disabled={disabled}
    className="px-5 py-2.5 rounded-full text-[13px] font-semibold bg-[#1c1c1e] border border-white/[0.08] text-[#a1a1a6] hover:text-white hover:bg-[#2c2c2e] disabled:opacity-30 disabled:cursor-default transition-all cursor-pointer"
  >
    {children}
  </button>
);
