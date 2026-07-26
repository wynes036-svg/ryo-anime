import React from 'react';
import { WatchHistoryItem } from '../types';
import { Play, X } from 'lucide-react';

interface ContinueWatchingProps {
  history: WatchHistoryItem[];
  onPlayEpisode: (animeId: string, episodeNum: number, isDub?: boolean) => void;
  onRemoveFromHistory: (animeId: string) => void;
}

export const ContinueWatching: React.FC<ContinueWatchingProps> = ({
  history, onPlayEpisode, onRemoveFromHistory,
}) => {
  if (!history || history.length === 0) return null;

  return (
    <section className="my-10">

      {/* Header — Apple TV shelf style */}
      <div className="flex items-end justify-between mb-4">
        <h2 className="section-heading">Continue Watching</h2>
        <span className="text-[12px] text-[#6e6e73] mb-0.5">
          {history.length} {history.length === 1 ? 'show' : 'shows'}
        </span>
      </div>

      {/* Horizontal scroll shelf */}
      <div className="flex gap-4 overflow-x-auto pb-2 no-scrollbar">
        {history.map((item) => {
          const totalSec = item.totalDurationSeconds || 1440;
          const progSec  = item.progressSeconds > 0 ? item.progressSeconds : Math.floor(totalSec * 0.45);
          const percent  = Math.min(100, Math.max(4, Math.round((progSec / totalSec) * 100)));

          return (
            <div
              key={`${item.animeId}-${item.episodeNumber}`}
              className="group relative shrink-0 w-[280px] sm:w-[320px] rounded-2xl overflow-hidden bg-[#1c1c1e] border border-white/[0.07] hover:border-white/20 transition-all cursor-pointer"
              onClick={() => onPlayEpisode(item.animeId, item.episodeNumber, item.audioType === 'dub')}
            >
              {/* Landscape thumbnail — 16:9 */}
              <div className="relative aspect-video w-full overflow-hidden bg-[#111]">
                <img
                  src={item.poster}
                  alt={item.animeTitle}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />

                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

                {/* Play button — centered on hover */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="w-14 h-14 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-2xl">
                    <Play className="w-5 h-5 fill-black text-black ml-0.5" />
                  </div>
                </div>

                {/* Remove button */}
                <button
                  onClick={(e) => { e.stopPropagation(); onRemoveFromHistory(item.animeId); }}
                  className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-black/60 backdrop-blur-sm border border-white/10 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white hover:text-black z-10 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>

                {/* Episode label */}
                <div className="absolute bottom-2.5 left-3 flex items-center gap-1.5">
                  <span className="text-[11px] font-semibold text-white/80 bg-black/50 backdrop-blur-sm px-2 py-0.5 rounded-full">
                    Ep {item.episodeNumber}
                  </span>
                  <span className="text-[11px] text-white/50">
                    {item.audioType === 'dub' ? 'Dub' : 'Sub'}
                  </span>
                </div>
              </div>

              {/* Progress bar — Apple TV red/white style */}
              <div className="h-1 w-full bg-white/10">
                <div
                  className="h-full bg-white transition-all duration-300 rounded-full"
                  style={{ width: `${percent}%` }}
                />
              </div>

              {/* Card info */}
              <div className="px-3.5 py-3">
                <h3 className="text-[14px] font-semibold text-white tracking-[-0.01em] truncate">
                  {item.animeTitle}
                </h3>
                <p className="text-[12px] text-[#6e6e73] mt-0.5 truncate">
                  {item.episodeTitle || `Episode ${item.episodeNumber}`}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
