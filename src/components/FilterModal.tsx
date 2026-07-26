import React, { useState } from 'react';
import { FilterState } from '../types';
import { POPULAR_GENRES } from '../data/animeDatabase';
import { X, SlidersHorizontal, Check, RefreshCw } from 'lucide-react';

interface FilterModalProps {
  currentFilters: FilterState;
  onApplyFilters: (filters: FilterState) => void;
  onClose: () => void;
}

export const FilterModal: React.FC<FilterModalProps> = ({
  currentFilters,
  onApplyFilters,
  onClose
}) => {
  const [filters, setFilters] = useState<FilterState>(currentFilters);

  const YEARS = ['All', '2025', '2024', '2023', '2022', '2021', '2020'];
  const FORMATS = ['All', 'TV', 'Movie', 'OVA', 'Special'];
  const STATUSES = ['All', 'Currently Airing', 'Finished Airing'];

  const handleReset = () => {
    const resetState: FilterState = {
      query: '',
      genre: 'All',
      season: 'All',
      year: 'All',
      type: 'All',
      status: 'All',
      sort: 'popularity',
      page: 1
    };
    setFilters(resetState);
    onApplyFilters(resetState);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-2xl flex items-center justify-center p-4">
      <div className="relative w-full max-w-2xl glass-panel border border-white/15 rounded-2xl p-6 shadow-2xl overflow-y-auto max-h-[90vh]">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-5">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-5 h-5 text-white" />
            <h2 className="text-lg font-black text-white">ADVANCED ANIME FILTERS</h2>
          </div>

          <button
            id="btn-close-filter-modal"
            data-focusable="true"
            onClick={onClose}
            className="p-2 rounded-full bg-white/10 border border-white/20 text-gray-300 hover:text-white hover:bg-white/20 transition-all cursor-pointer"
            title="Close [Esc]"
          >
            <X className="w-5 h-5 text-white" />
          </button>
        </div>

        {/* Filters Form */}
        <div className="space-y-5">
          
          {/* Genre */}
          <div>
            <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-2">Genre</label>
            <div className="flex flex-wrap gap-1.5">
              {POPULAR_GENRES.map((g) => (
                <button
                  key={g}
                  id={`filter-genre-${g}`}
                  data-focusable="true"
                  onClick={() => setFilters({ ...filters, genre: g })}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                    filters.genre === g
                      ? 'bg-white text-black border-white font-extrabold'
                      : 'bg-white/5 text-gray-300 border-white/10 hover:border-white/30 hover:bg-white/10'
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>

          {/* Format */}
          <div>
            <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-2">Format</label>
            <div className="flex flex-wrap gap-2">
              {FORMATS.map((fmt) => (
                <button
                  key={fmt}
                  id={`filter-fmt-${fmt}`}
                  data-focusable="true"
                  onClick={() => setFilters({ ...filters, type: fmt })}
                  className={`px-4 py-1.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                    filters.type === fmt
                      ? 'bg-white text-black border-white font-extrabold'
                      : 'bg-white/5 text-gray-300 border-white/10 hover:border-white/30 hover:bg-white/10'
                  }`}
                >
                  {fmt}
                </button>
              ))}
            </div>
          </div>

          {/* Release Year */}
          <div>
            <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-2">Year</label>
            <div className="flex flex-wrap gap-2">
              {YEARS.map((yr) => (
                <button
                  key={yr}
                  id={`filter-yr-${yr}`}
                  data-focusable="true"
                  onClick={() => setFilters({ ...filters, year: yr })}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                    filters.year === yr
                      ? 'bg-white text-black border-white font-extrabold'
                      : 'bg-white/5 text-gray-300 border-white/10 hover:border-white/30 hover:bg-white/10'
                  }`}
                >
                  {yr}
                </button>
              ))}
            </div>
          </div>

          {/* Status */}
          <div>
            <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-2">Airing Status</label>
            <div className="flex flex-wrap gap-2">
              {STATUSES.map((st) => (
                <button
                  key={st}
                  id={`filter-st-${st}`}
                  data-focusable="true"
                  onClick={() => setFilters({ ...filters, status: st })}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                    filters.status === st
                      ? 'bg-white text-black border-white font-extrabold'
                      : 'bg-white/5 text-gray-300 border-white/10 hover:border-white/30 hover:bg-white/10'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>

        </div>

        {/* Footer Actions */}
        <div className="mt-8 pt-4 border-t border-white/10 flex items-center justify-between gap-4">
          <button
            id="btn-reset-filters"
            data-focusable="true"
            onClick={handleReset}
            className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-gray-400 hover:text-white flex items-center gap-1.5 text-xs font-bold cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>RESET</span>
          </button>

          <button
            id="btn-apply-filters"
            data-focusable="true"
            onClick={() => {
              onApplyFilters(filters);
              onClose();
            }}
            className="px-6 py-2.5 rounded-xl bg-white text-black font-extrabold text-xs flex items-center gap-2 hover:bg-gray-200 shadow-lg shadow-white/10 cursor-pointer"
          >
            <Check className="w-4 h-4" />
            <span>APPLY FILTERS</span>
          </button>
        </div>

      </div>
    </div>
  );
};
