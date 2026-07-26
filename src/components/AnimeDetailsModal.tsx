import React, { useState } from 'react';
import { AnimeDetails, WatchStatus } from '../types';
import { X, Play, Star, Plus, Film, Tv, UserCheck } from 'lucide-react';

interface AnimeDetailsModalProps {
  anime: AnimeDetails | null;
  onClose: () => void;
  onPlayEpisode: (anime: AnimeDetails, episodeNum: number, isDub?: boolean) => void;
  onSaveBookmark: (anime: AnimeDetails, status: WatchStatus) => void;
  currentBookmarkStatus?: WatchStatus | null;
}

export const AnimeDetailsModal: React.FC<AnimeDetailsModalProps> = ({
  anime,
  onClose,
  onPlayEpisode,
  onSaveBookmark,
  currentBookmarkStatus
}) => {
  const [selectedTab, setSelectedTab] = useState<'episodes' | 'characters' | 'trailer'>('episodes');
  const [episodeRangeIndex, setEpisodeRangeIndex] = useState(0);
  const [isDub, setIsDub] = useState(false);
  const [showStatusDropdown, setShowStatusDropdown] = useState(false);

  if (!anime) return null;

  const totalEps = anime.episodes?.length || anime.totalEpisodes || 12;
  const episodesPerPage = 50;
  const totalPages = Math.ceil(totalEps / episodesPerPage);

  const visibleEpisodes = (anime.episodes || []).slice(
    episodeRangeIndex * episodesPerPage,
    (episodeRangeIndex + 1) * episodesPerPage
  );

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-2xl flex items-center justify-center p-2 sm:p-4 md:p-6">
      <div className="relative w-full max-w-5xl glass-panel rounded-2xl overflow-hidden shadow-2xl my-auto border border-white/15">
        
        {/* Close Button */}
        <button
          id="btn-close-details-modal"
          data-focusable="true"
          onClick={onClose}
          className="absolute top-4 right-4 z-30 p-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/20 text-gray-300 hover:text-white hover:bg-white/20 transition-all cursor-pointer"
          title="Close Modal [Esc]"
        >
          <X className="w-5 h-5 text-white" />
        </button>

        {/* Hero Banner Header */}
        <div className="relative h-64 sm:h-80 w-full overflow-hidden bg-black">
          <img
            src={anime.banner || anime.poster}
            alt={anime.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050608] via-[#050608]/70 to-transparent" />

          {/* Banner Overlaid Quick Details */}
          <div className="absolute bottom-4 left-6 right-6 flex items-end justify-between gap-4">
            <div className="flex items-end gap-4">
              <img
                src={anime.poster}
                alt={anime.title}
                className="w-24 sm:w-32 rounded-xl border border-white/30 shadow-2xl hidden sm:block object-cover aspect-[2/3]"
              />
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-bold px-2.5 py-0.5 rounded bg-white/10 backdrop-blur-md border border-white/20 text-white uppercase">
                    {anime.type}
                  </span>
                  <span className="text-xs font-semibold text-gray-200 flex items-center gap-1 bg-black/60 backdrop-blur-md px-2 py-0.5 rounded border border-white/10">
                    <Star className="w-3 h-3 fill-gray-200 text-gray-200" />
                    {anime.score}
                  </span>
                </div>
                <h1 className="text-2xl sm:text-4xl font-black text-white leading-tight drop-shadow-md">
                  {anime.title}
                </h1>
                {anime.titleJapanese && (
                  <p className="text-xs text-gray-400 font-medium mt-0.5">{anime.titleJapanese}</p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Modal Main Body */}
        <div className="p-6">
          {/* Metadata Badges & Action Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/10">
            <div className="flex flex-wrap items-center gap-3 text-xs text-gray-300">
              <span className="bg-white/5 backdrop-blur-md px-3 py-1 rounded-lg border border-white/10 font-medium">
                Year: <strong className="text-white">{anime.releaseYear}</strong>
              </span>
              <span className="bg-white/5 backdrop-blur-md px-3 py-1 rounded-lg border border-white/10 font-medium">
                Studio: <strong className="text-gray-200">{anime.studio || 'Animation Studio'}</strong>
              </span>
              <span className="bg-white/5 backdrop-blur-md px-3 py-1 rounded-lg border border-white/10 font-medium">
                Status: <strong className="text-gray-200">{anime.status}</strong>
              </span>
              <span className="bg-white/5 backdrop-blur-md px-3 py-1 rounded-lg border border-white/10 font-medium">
                Episodes: <strong className="text-white">{totalEps}</strong>
              </span>
            </div>

            {/* Bookmark Status Selector */}
            <div className="relative">
              <button
                id="btn-details-bookmark-status"
                data-focusable="true"
                onClick={() => setShowStatusDropdown(!showStatusDropdown)}
                className={`px-4 py-2 rounded-xl text-xs font-bold border flex items-center gap-2 cursor-pointer transition-all backdrop-blur-md ${
                  currentBookmarkStatus
                    ? 'bg-white/20 border-white text-white'
                    : 'bg-white/5 border-white/20 text-white hover:bg-white/15'
                }`}
              >
                <Plus className="w-4 h-4 text-white" />
                <span>{currentBookmarkStatus ? `List: ${currentBookmarkStatus.replace('_', ' ').toUpperCase()}` : 'ADD TO LIST'}</span>
              </button>

              {showStatusDropdown && (
                <div className="absolute right-0 mt-2 w-48 bg-black/90 border border-white/20 rounded-xl shadow-2xl z-40 p-1 backdrop-blur-2xl">
                  {(['watching', 'plan_to_watch', 'completed', 'favorite'] as WatchStatus[]).map((st) => (
                    <button
                      key={st}
                      id={`bookmark-option-${st}`}
                      data-focusable="true"
                      onClick={() => {
                        onSaveBookmark(anime, st);
                        setShowStatusDropdown(false);
                      }}
                      className="w-full text-left px-3 py-2 text-xs font-semibold text-gray-200 hover:bg-white hover:text-black rounded-lg transition-all capitalize cursor-pointer"
                    >
                      {st.replace('_', ' ')}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Synopsis & Genres */}
          <div className="my-5">
            <p className="text-sm text-gray-300 leading-relaxed max-w-4xl">{anime.synopsis}</p>
            <div className="flex flex-wrap gap-2 mt-3">
              {anime.genres.map((g) => (
                <span key={g} className="text-xs font-semibold px-3 py-1 rounded-lg bg-white/5 backdrop-blur-md border border-white/10 text-gray-300">
                  {g}
                </span>
              ))}
            </div>
          </div>

          {/* Tabs: Episodes vs Cast vs Trailer */}
          <div className="flex items-center justify-between border-b border-white/10 pb-3 my-4">
            <div className="flex gap-2">
              <button
                id="btn-tab-episodes"
                data-focusable="true"
                onClick={() => setSelectedTab('episodes')}
                className={`px-4 py-2 rounded-xl text-xs font-extrabold flex items-center gap-2 cursor-pointer transition-all ${
                  selectedTab === 'episodes'
                    ? 'bg-white text-black shadow-lg shadow-white/10'
                    : 'bg-white/5 text-gray-400 hover:text-white border border-white/10'
                }`}
              >
                <Film className="w-4 h-4" />
                <span>EPISODES ({totalEps})</span>
              </button>

              {anime.characters && anime.characters.length > 0 && (
                <button
                  id="btn-tab-characters"
                  data-focusable="true"
                  onClick={() => setSelectedTab('characters')}
                  className={`px-4 py-2 rounded-xl text-xs font-extrabold flex items-center gap-2 cursor-pointer transition-all ${
                    selectedTab === 'characters'
                      ? 'bg-white text-black shadow-lg shadow-white/10'
                      : 'bg-white/5 text-gray-400 hover:text-white border border-white/10'
                  }`}
                >
                  <UserCheck className="w-4 h-4" />
                  <span>CHARACTERS</span>
                </button>
              )}

              {anime.trailerUrl && (
                <button
                  id="btn-tab-trailer"
                  data-focusable="true"
                  onClick={() => setSelectedTab('trailer')}
                  className={`px-4 py-2 rounded-xl text-xs font-extrabold flex items-center gap-2 cursor-pointer transition-all ${
                    selectedTab === 'trailer'
                      ? 'bg-white text-black shadow-lg shadow-white/10'
                      : 'bg-white/5 text-gray-400 hover:text-white border border-white/10'
                  }`}
                >
                  <Tv className="w-4 h-4" />
                  <span>TRAILER</span>
                </button>
              )}
            </div>

            {/* Audio Toggle (Sub vs Dub) */}
            {selectedTab === 'episodes' && (
              <div className="flex items-center bg-white/5 p-1 rounded-xl border border-white/10 text-xs font-bold backdrop-blur-md">
                <button
                  id="btn-audio-sub"
                  data-focusable="true"
                  onClick={() => setIsDub(false)}
                  className={`px-3 py-1 rounded-lg transition-all cursor-pointer ${!isDub ? 'bg-white text-black font-extrabold' : 'text-gray-400 hover:text-white'}`}
                >
                  SUB
                </button>
                <button
                  id="btn-audio-dub"
                  data-focusable="true"
                  onClick={() => setIsDub(true)}
                  className={`px-3 py-1 rounded-lg transition-all cursor-pointer ${isDub ? 'bg-white text-black font-extrabold' : 'text-gray-400 hover:text-white'}`}
                >
                  DUB
                </button>
              </div>
            )}
          </div>

          {/* Tab 1: Episodes (Netflix Style List) */}
          {selectedTab === 'episodes' && (
            <div>
              {/* Pagination Range Selector if episodes > 50 */}
              {totalPages > 1 && (
                <div className="flex flex-wrap items-center gap-2 mb-4">
                  <span className="text-xs text-gray-400 font-bold uppercase tracking-wider mr-2">Range:</span>
                  {Array.from({ length: totalPages }).map((_, idx) => {
                    const rangeStart = idx * episodesPerPage + 1;
                    const rangeEnd = Math.min((idx + 1) * episodesPerPage, totalEps);
                    return (
                      <button
                        key={idx}
                        id={`ep-range-btn-${idx}`}
                        data-focusable="true"
                        onClick={() => setEpisodeRangeIndex(idx)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-all cursor-pointer ${
                          episodeRangeIndex === idx
                            ? 'bg-white text-black border-white'
                            : 'bg-white/5 border-white/10 text-gray-400 hover:text-white'
                        }`}
                      >
                        {rangeStart} - {rangeEnd}
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Vertical Episode Rows */}
              <div className="space-y-3 max-h-[460px] overflow-y-auto pr-2 custom-scrollbar">
                {visibleEpisodes.map((ep) => (
                  <div
                    key={ep.id}
                    id={`ep-row-${ep.number}`}
                    onClick={() => onPlayEpisode(anime, ep.number, isDub)}
                    className="group relative flex flex-col sm:flex-row items-start sm:items-center justify-between p-3 sm:p-4 rounded-xl bg-white/5 border border-white/10 hover:border-white/40 hover:bg-white/10 transition-all cursor-pointer backdrop-blur-md gap-4"
                  >
                    {/* Ep Number + Thumbnail */}
                    <div className="flex items-center gap-4 shrink-0 w-full sm:w-auto">
                      <span className="font-mono text-xl sm:text-2xl font-black text-gray-500 group-hover:text-white transition-colors w-8 text-center shrink-0">
                        {ep.number}
                      </span>

                      <div className="relative aspect-video w-36 sm:w-44 rounded-xl overflow-hidden bg-black/60 border border-white/10 shrink-0">
                        <img
                          src={ep.thumbnail || anime.banner || anime.poster}
                          alt={ep.title || `Episode ${ep.number}`}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all flex items-center justify-center">
                          <div className="px-3 py-1.5 rounded-lg bg-white/90 text-black font-extrabold text-xs flex items-center gap-1 shadow-2xl group-hover:scale-105 transition-transform">
                            <Play className="w-3.5 h-3.5 fill-black" />
                            <span>PLAY</span>
                          </div>
                        </div>
                        <span className="absolute bottom-1 right-1 text-[10px] font-mono font-bold bg-black/80 px-1.5 py-0.5 rounded text-gray-200">
                          {ep.duration || '24m'}
                        </span>
                      </div>
                    </div>

                    {/* Metadata & Synopsis */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <h3 className="font-extrabold text-sm sm:text-base text-white group-hover:text-[#a1a1a6] transition-colors line-clamp-1">
                          {ep.title || `Episode ${ep.number}`}
                        </h3>
                        <span className="text-[10px] font-extrabold font-mono px-2 py-0.5 rounded bg-white/10 text-gray-200 border border-white/15 shrink-0">
                          {isDub ? 'ENGLISH DUB' : 'JAPANESE SUB'}
                        </span>
                      </div>

                      <p className="text-xs text-gray-300 leading-relaxed line-clamp-2">
                        {ep.synopsis || `${anime.title} Episode ${ep.number}. Watch high-speed full HD streaming with seamless audio and interactive server options.`}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tab 2: Characters */}
          {selectedTab === 'characters' && (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 max-h-[360px] overflow-y-auto pr-1">
              {(anime.characters || []).map((char) => (
                <div key={char.id} className="flex items-center gap-3 p-3 bg-white/5 rounded-xl border border-white/10 backdrop-blur-md">
                  <img src={char.image} alt={char.name} className="w-12 h-12 rounded-lg object-cover border border-white/10" />
                  <div>
                    <h4 className="font-bold text-xs text-white">{char.name}</h4>
                    <span className="text-[10px] text-gray-300 font-semibold">{char.role}</span>
                    {char.voiceActor && (
                      <p className="text-[10px] text-gray-400 mt-0.5">VA: {char.voiceActor.name}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Tab 3: Trailer */}
          {selectedTab === 'trailer' && anime.trailerUrl && (
            <div className="aspect-video w-full rounded-xl overflow-hidden border border-white/10 bg-black">
              <iframe
                src={anime.trailerUrl}
                title={`${anime.title} Trailer`}
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
