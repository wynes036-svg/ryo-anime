import React, { useState, useEffect, useRef } from 'react';
import { AnimeDetails, ServerSource } from '../types';
import { fetchServerSources, updateWatchHistory } from '../services/animeService';
import {
  X, Play, SkipForward, SkipBack, FastForward,
  CheckCircle2, ExternalLink, ChevronLeft, ChevronRight,
  Check
} from 'lucide-react';

const SERVER_META: Record<string, { label: string; tag: string }> = {
  'kiwi-neko':     { label: 'Kiwi',  tag: 'Fast'  },
  'meg-megaplay':  { label: 'Meg',   tag: 'Embed' },
  'ryu-embedsu':   { label: 'Ryu',   tag: 'Embed' },
  'light-kotocdn': { label: 'Light', tag: 'Fast'  },
  'near-vidsrc':   { label: 'Near',  tag: 'Fast'  },
  'misa-2anime':   { label: 'Misa',  tag: ''      },
  'raye-anify':    { label: 'Raye',  tag: ''      },
};

interface VideoPlayerModalProps {
  anime: AnimeDetails;
  episodeNumber: number;
  isDubDefault?: boolean;
  onClose: () => void;
  onSelectEpisode: (epNum: number) => void;
}

export const VideoPlayerModal: React.FC<VideoPlayerModalProps> = ({
  anime, episodeNumber, isDubDefault = false, onClose, onSelectEpisode,
}) => {
  const [servers, setServers]             = useState<ServerSource[]>([]);
  const [selectedServer, setSelectedServer] = useState<ServerSource | null>(null);
  const [isDub, setIsDub]                 = useState(isDubDefault);
  const [loading, setLoading]             = useState(true);
  const [autoNext, setAutoNext]           = useState(true);
  const [autoSkip, setAutoSkip]           = useState(true);
  const [skipNote, setSkipNote]           = useState<string | null>(null);
  const [countdown, setCountdown]         = useState<number | null>(null);
  const [showEpisodes, setShowEpisodes]   = useState(false);

  const videoRef   = useRef<HTMLVideoElement | null>(null);
  const timerRef   = useRef<ReturnType<typeof setInterval> | null>(null);
  const totalEps   = anime.episodes?.length || anime.totalEpisodes || 12;
  const currentEp  = anime.episodes?.find(e => e.number === episodeNumber);

  useEffect(() => {
    let alive = true;
    setLoading(true);
    setCountdown(null);
    if (timerRef.current) clearInterval(timerRef.current);

    fetchServerSources(anime.id, episodeNumber, isDub).then(data => {
      if (!alive) return;
      setServers(data);
      setSelectedServer(data[0] || null);
      setLoading(false);
      updateWatchHistory({
        animeId: anime.id,
        animeTitle: anime.title,
        poster: anime.poster,
        episodeId: `${anime.id}-ep-${episodeNumber}`,
        episodeNumber,
        episodeTitle: currentEp?.title || `Episode ${episodeNumber}`,
        progressSeconds: 0,
        totalDurationSeconds: 1440,
        audioType: isDub ? 'dub' : 'sub',
      });
    });

    return () => {
      alive = false;
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [anime.id, episodeNumber, isDub]);

  const goNext = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    setCountdown(null);
    if (episodeNumber < totalEps) onSelectEpisode(episodeNumber + 1);
  };

  const goPrev = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    setCountdown(null);
    if (episodeNumber > 1) onSelectEpisode(episodeNumber - 1);
  };

  const skipIntro = () => {
    if (videoRef.current) videoRef.current.currentTime += 85;
    setSkipNote('Skipped intro');
    setTimeout(() => setSkipNote(null), 2500);
  };

  const handleEnded = () => {
    if (autoNext && episodeNumber < totalEps) {
      setCountdown(5);
      let c = 5;
      timerRef.current = setInterval(() => {
        c -= 1;
        if (c <= 0) { clearInterval(timerRef.current!); goNext(); }
        else setCountdown(c);
      }, 1000);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black flex flex-col overflow-hidden">

      {/* ── Top bar ────────────────────────────────────────────────────── */}
      <div className="flex-none flex items-center justify-between px-6 py-4 border-b border-white/[0.07] bg-black/95 backdrop-blur-xl">

        {/* Back + title */}
        <div className="flex items-center gap-4 min-w-0">
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-[#1c1c1e] hover:bg-[#2c2c2e] flex items-center justify-center text-white transition-all cursor-pointer shrink-0"
            title="Back [Esc]"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div className="min-w-0">
            <h1 className="text-[15px] font-semibold text-white tracking-[-0.01em] truncate leading-tight">
              {anime.title}
            </h1>
            <p className="text-[12px] text-[#6e6e73] mt-0.5">
              Episode {episodeNumber} of {totalEps}
              <span className="mx-1.5 text-[#3a3a3c]">·</span>
              {isDub ? 'English Dub' : 'Japanese Sub'}
            </p>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-2 shrink-0">

          {/* Skip toggle */}
          <ToggleBtn active={autoSkip} onClick={() => setAutoSkip(s => !s)}>
            Skip Intro
          </ToggleBtn>

          {/* Auto next toggle */}
          <ToggleBtn active={autoNext} onClick={() => setAutoNext(s => !s)}>
            Auto Next
          </ToggleBtn>

          {/* Sub / Dub */}
          <div className="flex items-center bg-[#1c1c1e] rounded-full p-0.5 border border-white/[0.08] text-[12px] font-semibold">
            <button
              onClick={() => setIsDub(false)}
              className={`px-3 py-1 rounded-full transition-all cursor-pointer ${!isDub ? 'bg-white text-black' : 'text-[#a1a1a6] hover:text-white'}`}
            >
              Sub
            </button>
            <button
              onClick={() => setIsDub(true)}
              className={`px-3 py-1 rounded-full transition-all cursor-pointer ${isDub ? 'bg-white text-black' : 'text-[#a1a1a6] hover:text-white'}`}
            >
              Dub
            </button>
          </div>

        </div>
      </div>

      {/* ── Main content ───────────────────────────────────────────────── */}
      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">

        {/* Video column */}
        <div className="flex-1 flex flex-col overflow-y-auto">

          {/* Video frame */}
          <div className="relative w-full bg-black" style={{ aspectRatio: '16/9' }}>

            {loading ? (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
                <div className="w-10 h-10 rounded-full border-2 border-white/20 border-t-white animate-spin" />
                <p className="text-[13px] text-[#6e6e73] font-medium">Loading stream…</p>
              </div>
            ) : selectedServer ? (
              <>
                {selectedServer.type === 'iframe' ? (
                  <iframe
                    src={selectedServer.url}
                    title={`Episode ${episodeNumber}`}
                    className="w-full h-full border-0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                ) : (
                  <video
                    ref={videoRef}
                    src={selectedServer.url}
                    controls
                    autoPlay
                    onEnded={handleEnded}
                    className="w-full h-full"
                  />
                )}

                {/* Skip intro pill — Apple TV style bottom-right */}
                <button
                  onClick={skipIntro}
                  className="absolute bottom-5 right-5 z-20 px-4 py-2 rounded-full bg-black/70 backdrop-blur-xl border border-white/20 text-white text-[13px] font-semibold hover:bg-white hover:text-black transition-all cursor-pointer flex items-center gap-1.5 shadow-2xl"
                >
                  <FastForward className="w-3.5 h-3.5" />
                  Skip Intro
                </button>

                {/* Skip notification */}
                {skipNote && (
                  <div className="absolute top-5 left-1/2 -translate-x-1/2 z-30 px-4 py-2 rounded-full bg-white/10 backdrop-blur-xl border border-white/15 text-white text-[13px] font-medium flex items-center gap-2 shadow-2xl">
                    <CheckCircle2 className="w-4 h-4 text-white" />
                    {skipNote}
                  </div>
                )}

                {/* Auto next countdown overlay */}
                {countdown !== null && (
                  <div className="absolute inset-0 z-40 bg-black/80 backdrop-blur-md flex flex-col items-center justify-center gap-6">
                    <p className="text-[13px] text-[#a1a1a6] font-medium uppercase tracking-widest">Up Next</p>
                    <h2 className="text-2xl font-black text-white tracking-tight">
                      {anime.title} — Episode {episodeNumber + 1}
                    </h2>
                    <div className="w-16 h-16 rounded-full border-2 border-white/20 flex items-center justify-center">
                      <span className="text-2xl font-black text-white">{countdown}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        onClick={goNext}
                        className="btn-primary px-7 py-2.5 text-[14px] flex items-center gap-2 cursor-pointer"
                      >
                        <Play className="w-4 h-4 fill-black text-black" />
                        Play Now
                      </button>
                      <button
                        onClick={() => { if (timerRef.current) clearInterval(timerRef.current); setCountdown(null); }}
                        className="btn-secondary px-7 py-2.5 text-[14px] cursor-pointer"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                )}
              </>
            ) : (
              <div className="absolute inset-0 flex items-center justify-center text-[#6e6e73] text-[14px]">
                No server available. Please try another.
              </div>
            )}
          </div>

          {/* Below-video controls — Apple TV Info section style */}
          <div className="px-6 lg:px-8 py-6 space-y-6">

            {/* Episode nav + title */}
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[12px] text-[#6e6e73] font-medium uppercase tracking-widest mb-1">
                  Episode {episodeNumber}
                </p>
                <h2 className="text-[22px] font-black text-white tracking-[-0.02em] leading-tight">
                  {currentEp?.title || `Episode ${episodeNumber}`}
                </h2>
                <p className="text-[13px] text-[#6e6e73] mt-1">
                  {anime.title} · {currentEp?.duration || '24m'}
                </p>
              </div>

              {/* Prev / Next — Apple TV style */}
              <div className="flex items-center gap-2 shrink-0">
                <NavBtn onClick={goPrev} disabled={episodeNumber <= 1} title="Previous Episode">
                  <SkipBack className="w-4 h-4" />
                </NavBtn>
                <NavBtn onClick={goNext} disabled={episodeNumber >= totalEps} title="Next Episode">
                  <SkipForward className="w-4 h-4" />
                </NavBtn>
              </div>
            </div>

            {/* Divider */}
            <div className="h-px bg-white/[0.07]" />

            {/* Server selector — Apple TV settings-row style */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <p className="text-[13px] font-semibold text-[#a1a1a6] uppercase tracking-widest">
                  Streaming Server
                </p>
                {selectedServer && selectedServer.type === 'iframe' && (
                  <a
                    href={selectedServer.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-[12px] text-[#a1a1a6] hover:text-white transition-colors"
                  >
                    Open in tab <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>

              {/* Servers as clean rows — like Apple TV audio/subtitle settings */}
              <div className="rounded-2xl bg-[#111111] border border-white/[0.07] overflow-hidden divide-y divide-white/[0.05]">
                {servers.map((srv) => {
                  const meta = SERVER_META[srv.id];
                  const active = selectedServer?.id === srv.id;
                  return (
                    <button
                      key={srv.id}
                      onClick={() => setSelectedServer(srv)}
                      className="w-full flex items-center justify-between px-5 py-3.5 hover:bg-white/[0.04] transition-colors cursor-pointer text-left"
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-[15px] font-semibold text-white">
                          {meta?.label || srv.name}
                        </span>
                        {meta?.tag && (
                          <span className="px-2 py-0.5 rounded-full bg-white/[0.07] border border-white/[0.08] text-[10px] font-semibold text-[#6e6e73] uppercase tracking-wide">
                            {meta.tag}
                          </span>
                        )}
                        <span className="text-[12px] text-[#6e6e73]">{srv.quality}</span>
                      </div>
                      {active && <Check className="w-4 h-4 text-white shrink-0" />}
                    </button>
                  );
                })}
              </div>

              <p className="text-[12px] text-[#6e6e73] mt-3">
                If a server doesn't load, try Kiwi or Near for the fastest stream.
              </p>
            </div>

          </div>
        </div>

        {/* ── Episode sidebar ─────────────────────────────────────────── */}
        {/* Mobile: collapsible. Desktop: always visible */}
        <div className="lg:w-80 xl:w-96 flex flex-col border-t border-white/[0.07] lg:border-t-0 lg:border-l lg:border-white/[0.07] bg-[#0a0a0a]">

          {/* Sidebar header */}
          <div className="flex items-center justify-between px-5 py-4 border-b border-white/[0.07]">
            <h3 className="text-[15px] font-semibold text-white tracking-[-0.01em]">Episodes</h3>
            <span className="text-[12px] text-[#6e6e73]">{episodeNumber} of {totalEps}</span>
          </div>

          {/* Episode list */}
          <div className="flex-1 overflow-y-auto custom-scrollbar">
            {Array.from({ length: totalEps }).map((_, i) => {
              const epNum  = i + 1;
              const active = epNum === episodeNumber;
              const ep     = anime.episodes?.find(e => e.number === epNum);
              const thumb  = ep?.thumbnail || anime.banner || anime.poster;
              const title  = ep?.title || `Episode ${epNum}`;

              return (
                <button
                  key={epNum}
                  onClick={() => onSelectEpisode(epNum)}
                  className={`w-full flex items-center gap-3 px-4 py-3 border-b border-white/[0.04] hover:bg-white/[0.04] transition-colors cursor-pointer text-left ${
                    active ? 'bg-white/[0.06]' : ''
                  }`}
                >
                  {/* Thumbnail */}
                  <div className="relative w-20 aspect-video rounded-lg overflow-hidden bg-[#1c1c1e] shrink-0">
                    <img src={thumb} alt={title} className="w-full h-full object-cover" />
                    {active && (
                      <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                        <div className="w-5 h-5 rounded-full bg-white flex items-center justify-center">
                          <Play className="w-2.5 h-2.5 fill-black text-black ml-0.5" />
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Text */}
                  <div className="flex-1 min-w-0">
                    <p className={`text-[11px] font-medium mb-0.5 ${active ? 'text-white' : 'text-[#6e6e73]'}`}>
                      Episode {epNum}
                    </p>
                    <p className={`text-[13px] font-semibold truncate leading-snug ${active ? 'text-white' : 'text-[#a1a1a6]'}`}>
                      {title}
                    </p>
                    <p className="text-[11px] text-[#6e6e73] mt-0.5">{ep?.duration || '24m'}</p>
                  </div>

                  {active && <div className="w-1 h-8 rounded-full bg-white shrink-0" />}
                </button>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
};

/* ── Small reusable components ─────────────────────────────────────────── */

const ToggleBtn: React.FC<{ active: boolean; onClick: () => void; children: React.ReactNode }> = ({
  active, onClick, children,
}) => (
  <button
    onClick={onClick}
    className={`px-3 py-1.5 rounded-full text-[12px] font-semibold transition-all cursor-pointer border ${
      active
        ? 'bg-white text-black border-white'
        : 'bg-transparent text-[#a1a1a6] border-white/[0.1] hover:text-white hover:border-white/25'
    }`}
  >
    {children}
  </button>
);

const NavBtn: React.FC<{
  onClick: () => void;
  disabled: boolean;
  title: string;
  children: React.ReactNode;
}> = ({ onClick, disabled, title, children }) => (
  <button
    onClick={onClick}
    disabled={disabled}
    title={title}
    className="w-10 h-10 rounded-full bg-[#1c1c1e] hover:bg-[#2c2c2e] disabled:opacity-25 flex items-center justify-center text-white transition-all cursor-pointer disabled:cursor-default"
  >
    {children}
  </button>
);
