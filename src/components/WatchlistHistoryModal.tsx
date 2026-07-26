import React, { useState } from 'react';
import { UserBookmark, WatchHistoryItem, WatchStatus, Anime } from '../types';
import { X, Bookmark, History, Trash2, Play } from 'lucide-react';

interface WatchlistHistoryModalProps {
  initialTab?: 'watchlist' | 'history';
  bookmarks: UserBookmark[];
  history: WatchHistoryItem[];
  onClose: () => void;
  onSelectAnime: (anime: Anime) => void;
  onPlayEpisode: (anime: Anime, episodeNum: number) => void;
  onRemoveBookmark: (animeId: string) => void;
}

export const WatchlistHistoryModal: React.FC<WatchlistHistoryModalProps> = ({
  initialTab = 'watchlist',
  bookmarks,
  history,
  onClose,
  onSelectAnime,
  onPlayEpisode,
  onRemoveBookmark
}) => {
  const [tab, setTab] = useState<'watchlist' | 'history'>(initialTab);
  const [filterCategory, setFilterCategory] = useState<WatchStatus | 'all'>('all');

  const filteredBookmarks = filterCategory === 'all'
    ? bookmarks
    : bookmarks.filter(b => b.status === filterCategory);

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-2xl flex items-center justify-center p-4">
      <div className="relative w-full max-w-4xl glass-panel border border-white/15 rounded-2xl p-6 shadow-2xl flex flex-col h-[640px]">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-white/10">
          <div className="flex items-center gap-3">
            <button
              id="tab-watchlist-btn"
              data-focusable="true"
              onClick={() => setTab('watchlist')}
              className={`px-4 py-2 rounded-xl text-xs font-extrabold flex items-center gap-2 transition-all cursor-pointer ${
                tab === 'watchlist'
                  ? 'bg-white text-black shadow-lg shadow-white/10'
                  : 'bg-white/5 text-gray-400 border border-white/10 hover:text-white'
              }`}
            >
              <Bookmark className="w-4 h-4" />
              <span>SAVED WATCHLIST ({bookmarks.length})</span>
            </button>

            <button
              id="tab-history-btn"
              data-focusable="true"
              onClick={() => setTab('history')}
              className={`px-4 py-2 rounded-xl text-xs font-extrabold flex items-center gap-2 transition-all cursor-pointer ${
                tab === 'history'
                  ? 'bg-white text-black shadow-lg shadow-white/10'
                  : 'bg-white/5 text-gray-400 border border-white/10 hover:text-white'
              }`}
            >
              <History className="w-4 h-4" />
              <span>WATCH HISTORY ({history.length})</span>
            </button>
          </div>

          <button
            id="btn-close-watchlist-modal"
            data-focusable="true"
            onClick={onClose}
            className="p-2.5 rounded-full bg-white/10 border border-white/20 text-gray-300 hover:text-white hover:bg-white/20 transition-all cursor-pointer"
            title="Close [Esc]"
          >
            <X className="w-5 h-5 text-white" />
          </button>
        </div>

        {/* Tab 1: Watchlist */}
        {tab === 'watchlist' && (
          <div className="flex-1 flex flex-col pt-4 overflow-hidden">
            {/* Category Filter Pills */}
            <div className="flex gap-2 pb-4 overflow-x-auto no-scrollbar">
              {(['all', 'watching', 'plan_to_watch', 'completed', 'favorite'] as const).map((cat) => (
                <button
                  key={cat}
                  id={`cat-filter-${cat}`}
                  data-focusable="true"
                  onClick={() => setFilterCategory(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-all uppercase shrink-0 cursor-pointer ${
                    filterCategory === cat
                      ? 'bg-white text-black border-white font-extrabold'
                      : 'bg-white/5 border-white/10 text-gray-400 hover:text-white'
                  }`}
                >
                  {cat.replace('_', ' ')}
                </button>
              ))}
            </div>

            {filteredBookmarks.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center text-gray-400">
                <Bookmark className="w-12 h-12 text-gray-600 mb-2" />
                <p className="font-semibold text-sm">No anime saved in this category yet.</p>
              </div>
            ) : (
              <div className="flex-1 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 pr-1">
                {filteredBookmarks.map((item) => (
                  <div
                    key={item.animeId}
                    id={`bookmark-item-${item.animeId}`}
                    data-focusable="true"
                    onClick={() => onSelectAnime(item.anime)}
                    className="flex gap-3 p-3 bg-white/5 border border-white/10 hover:border-white/30 rounded-xl transition-all cursor-pointer group backdrop-blur-md"
                  >
                    <img src={item.anime.poster} alt={item.anime.title} className="w-16 h-24 object-cover rounded-lg" />
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <span className="text-[10px] font-extrabold uppercase px-1.5 py-0.5 rounded bg-white/10 text-gray-300 border border-white/15">
                          {item.status.replace('_', ' ')}
                        </span>
                        <h4 className="font-bold text-sm text-white group-hover:text-gray-200 line-clamp-1 mt-1">
                          {item.anime.title}
                        </h4>
                        <span className="text-xs text-gray-400">{item.anime.releaseYear} • {item.anime.type}</span>
                      </div>

                      <div className="flex items-center justify-between pt-2">
                        <button
                          data-focusable="true"
                          onClick={(e) => {
                            e.stopPropagation();
                            onPlayEpisode(item.anime, 1);
                          }}
                          className="px-3 py-1 rounded bg-white text-black font-black text-[11px] flex items-center gap-1 hover:bg-gray-200 cursor-pointer"
                        >
                          <Play className="w-3 h-3 fill-black" />
                          <span>PLAY</span>
                        </button>

                        <button
                          data-focusable="true"
                          onClick={(e) => {
                            e.stopPropagation();
                            onRemoveBookmark(item.animeId);
                          }}
                          className="p-1 text-gray-500 hover:text-white transition-colors cursor-pointer"
                          title="Remove"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Tab 2: History */}
        {tab === 'history' && (
          <div className="flex-1 flex flex-col pt-4 overflow-hidden">
            {history.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center text-gray-400">
                <History className="w-12 h-12 text-gray-600 mb-2" />
                <p className="font-semibold text-sm">No watch history recorded yet.</p>
              </div>
            ) : (
              <div className="flex-1 overflow-y-auto space-y-3 pr-1">
                {history.map((item, idx) => (
                  <div
                    key={`${item.animeId}-${item.episodeNumber}-${idx}`}
                    id={`history-item-${idx}`}
                    data-focusable="true"
                    className="flex items-center justify-between p-3 bg-white/5 border border-white/10 hover:border-white/30 rounded-xl transition-all backdrop-blur-md"
                  >
                    <div className="flex items-center gap-3">
                      <img src={item.poster} alt={item.animeTitle} className="w-12 h-16 object-cover rounded-lg" />
                      <div>
                        <h4 className="font-bold text-sm text-white">{item.animeTitle}</h4>
                        <p className="text-xs text-gray-300 font-semibold mt-0.5">Episode {item.episodeNumber} • {item.audioType.toUpperCase()}</p>
                        <span className="text-[10px] text-gray-500">
                          {new Date(item.lastWatchedAt).toLocaleDateString()}
                        </span>
                      </div>
                    </div>

                    <button
                      data-focusable="true"
                      onClick={() => {
                        onPlayEpisode({ id: item.animeId, title: item.animeTitle, poster: item.poster, genres: [], score: 8.5, status: 'Currently Airing', totalEpisodes: 24, releaseYear: 2024, type: 'TV', synopsis: '' }, item.episodeNumber);
                      }}
                      className="px-4 py-2 rounded-xl bg-white text-black font-extrabold text-xs flex items-center gap-1.5 hover:bg-gray-200 shadow-md cursor-pointer"
                    >
                      <Play className="w-3.5 h-3.5 fill-black" />
                      <span>RESUME</span>
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
};
