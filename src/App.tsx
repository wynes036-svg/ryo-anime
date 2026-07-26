import React, { useState, useEffect } from 'react';
import { Anime, AnimeDetails, FilterState, UserBookmark, WatchHistoryItem, WatchStatus } from './types';
import { fetchTrendingAnime, fetchPopularAnime, searchAnime, fetchAnimeDetails, getBookmarks, getWatchHistory, saveBookmark, removeBookmark, removeFromWatchHistory } from './services/animeService';
import { Header } from './components/Header';
import { GenreBar } from './components/GenreBar';
import { HeroCarousel } from './components/HeroCarousel';
import { ContinueWatching } from './components/ContinueWatching';
import { TopRankedReel } from './components/TopRankedReel';
import { AiringSchedule } from './components/AiringSchedule';
import { AnimeGrid } from './components/AnimeGrid';
import { AnimeDetailsModal } from './components/AnimeDetailsModal';
import { VideoPlayerModal } from './components/VideoPlayerModal';
import { WatchlistHistoryModal } from './components/WatchlistHistoryModal';
import { FilterModal } from './components/FilterModal';
import { BrowsePage } from './components/BrowsePage';
import { NewPopularPage } from './components/NewPopularPage';
import { SAMPLE_ANIME_LIST } from './data/animeDatabase';

export type AppPage = 'home' | 'browse' | 'new-popular' | 'mylist';

export default function App() {
  // Data Collections State
  const [page, setPage] = useState<AppPage>('home');
  const [trending, setTrending] = useState<Anime[]>([]);
  const [popular, setPopular] = useState<Anime[]>([]);
  const [searchResults, setSearchResults] = useState<Anime[]>([]);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedGenre, setSelectedGenre] = useState<string>('All');
  const [loading, setLoading] = useState<boolean>(true);

  // Selected Item / Modals State
  const [selectedAnime, setSelectedAnime] = useState<AnimeDetails | null>(null);
  const [playingEpisode, setPlayingEpisode] = useState<{ anime: AnimeDetails; episodeNum: number; isDub?: boolean } | null>(null);
  const [isWatchlistOpen, setIsWatchlistOpen] = useState<boolean>(false);
  const [isFilterOpen, setIsFilterOpen] = useState<boolean>(false);
  const [filters, setFilters] = useState<FilterState>({
    query: '',
    genre: 'All',
    season: 'All',
    year: 'All',
    type: 'All',
    status: 'All',
    sort: 'popularity',
    page: 1
  });

  // Saved Bookmarks & History
  const [bookmarks, setBookmarks] = useState<UserBookmark[]>([]);
  const [history, setHistory] = useState<WatchHistoryItem[]>([]);

  // Initialize Data
  useEffect(() => {
    let isMounted = true;
    setLoading(true);

    // Load initial bookmarks & history
    setBookmarks(getBookmarks());
    setHistory(getWatchHistory());

    Promise.all([
      fetchTrendingAnime(),
      fetchPopularAnime()
    ]).then(([trendingData, popularData]) => {
      if (isMounted) {
        setTrending(trendingData);
        setPopular(popularData);
        setLoading(false);
      }
    }).catch(err => {
      console.warn('Initial load error:', err);
      if (isMounted) {
        setTrending(SAMPLE_ANIME_LIST.filter(a => a.isTrending));
        setPopular(SAMPLE_ANIME_LIST.filter(a => a.isPopular));
        setLoading(false);
      }
    });

    return () => {
      isMounted = false;
    };
  }, []);

  // Keyboard shortcut for escaping modals
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (playingEpisode) setPlayingEpisode(null);
        else if (selectedAnime) setSelectedAnime(null);
        else if (isWatchlistOpen) setIsWatchlistOpen(false);
        else if (isFilterOpen) setIsFilterOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [playingEpisode, selectedAnime, isWatchlistOpen, isFilterOpen]);

  // Handle Search & Genre filtering
  const handleSearch = async (query: string) => {
    setSearchQuery(query);
    if (!query && selectedGenre === 'All') {
      setSearchResults([]);
      return;
    }
    const results = await searchAnime(query, selectedGenre);
    setSearchResults(results);
  };

  const handleSelectGenre = async (genre: string) => {
    setSelectedGenre(genre);
    const results = await searchAnime(searchQuery, genre);
    setSearchResults(results);
  };

  const handleApplyFilters = async (newFilters: FilterState) => {
    setFilters(newFilters);
    const results = await searchAnime(newFilters.query, newFilters.genre);
    setSearchResults(results);
  };

  // Select Anime for details
  const handleSelectAnime = async (anime: Anime) => {
    const details = await fetchAnimeDetails(anime.id, anime);
    setSelectedAnime(details || {
      ...anime,
      episodes: Array.from({ length: anime.totalEpisodes || 12 }, (_, i) => ({
        id: `${anime.id}-ep-${i + 1}`,
        number: i + 1,
        title: `Episode ${i + 1}`,
        thumbnail: anime.banner || anime.poster,
        duration: anime.duration || '24m',
        isFiller: false,
        isDubAvailable: true
      })),
      characters: [],
      recommendations: []
    });
  };

  // Launch Video Player
  const handlePlayEpisode = async (anime: Anime, episodeNum: number = 1, isDub: boolean = false) => {
    let details = selectedAnime;
    if (!details || details.id !== anime.id) {
      details = await fetchAnimeDetails(anime.id, anime);
    }
    const finalDetails = details || {
      ...anime,
      episodes: Array.from({ length: anime.totalEpisodes || 12 }, (_, i) => ({
        id: `${anime.id}-ep-${i + 1}`,
        number: i + 1,
        title: `Episode ${i + 1}`,
        thumbnail: anime.banner || anime.poster,
        duration: anime.duration || '24m',
        isFiller: false,
        isDubAvailable: true
      })),
      characters: [],
      recommendations: []
    };
    setPlayingEpisode({
      anime: finalDetails,
      episodeNum,
      isDub
    });

    // Refresh history
    setTimeout(() => {
      setHistory(getWatchHistory());
    }, 100);
  };

  // Launch Video Player from Continue Watching by ID
  const handlePlayEpisodeById = async (animeId: string, episodeNum: number, isDub: boolean = false) => {
    const foundAnime = [...trending, ...popular, ...SAMPLE_ANIME_LIST].find(a => a.id === animeId);
    if (foundAnime) {
      await handlePlayEpisode(foundAnime, episodeNum, isDub);
    } else {
      const details = await fetchAnimeDetails(animeId);
      if (details) {
        await handlePlayEpisode(details, episodeNum, isDub);
      }
    }
  };

  const handleRemoveFromHistory = (animeId: string) => {
    const updated = removeFromWatchHistory(animeId);
    setHistory(updated);
  };

  // Save / Toggle Bookmark
  const handleSaveBookmark = (anime: Anime, status: WatchStatus) => {
    const updated = saveBookmark(anime, status);
    setBookmarks(updated);
  };

  const handleRemoveBookmark = (animeId: string) => {
    const updated = removeBookmark(animeId);
    setBookmarks(updated);
  };

  const isBookmarked = (animeId: string) => {
    return bookmarks.some(b => b.animeId === animeId);
  };

  const getBookmarkStatus = (animeId: string) => {
    const found = bookmarks.find(b => b.animeId === animeId);
    return found ? found.status : null;
  };

  return (
    <div className="min-h-screen bg-black text-[#f5f5f7] flex flex-col font-sans selection:bg-white/30 selection:text-white">
      
      {/* Header — sits on top of hero via z-index */}
      <Header
        onSearch={handleSearch}
        onOpenWatchlist={() => setIsWatchlistOpen(true)}
        onOpenHistory={() => setIsWatchlistOpen(true)}
        onOpenFilter={() => setIsFilterOpen(true)}
        currentPage={page}
        onNavigate={(p) => { setPage(p); setSearchQuery(''); setSearchResults([]); }}
      />

      {/* Main Body */}
      <main className="flex-1 pb-12">

        {/* Browse page */}
        {page === 'browse' && (
          <BrowsePage
            onSelectAnime={handleSelectAnime}
            onPlayEpisode={handlePlayEpisode}
            onToggleBookmark={(a) => handleSaveBookmark(a, 'watching')}
            isBookmarked={isBookmarked}
          />
        )}

        {/* New & Popular page */}
        {page === 'new-popular' && (
          <NewPopularPage
            trending={trending}
            popular={popular}
            loading={loading}
            onSelectAnime={handleSelectAnime}
            onPlayEpisode={handlePlayEpisode}
            onToggleBookmark={(a) => handleSaveBookmark(a, 'watching')}
            isBookmarked={isBookmarked}
          />
        )}

        {/* Home page */}
        {page === 'home' && (
          <>
            {(searchQuery || selectedGenre !== 'All' || searchResults.length > 0) ? (
              /* Search / filter results */
              <div className="max-w-7xl mx-auto px-4 lg:px-8">
                <GenreBar selectedGenre={selectedGenre} onSelectGenre={handleSelectGenre} />
                <AnimeGrid
                  title={searchQuery ? `Results for "${searchQuery}"` : `Genre: ${selectedGenre}`}
                  icon="trending"
                  animeList={searchResults}
                  loading={loading}
                  onSelectAnime={handleSelectAnime}
                  onPlayEpisode={handlePlayEpisode}
                  onToggleBookmark={(a) => handleSaveBookmark(a, 'watching')}
                  isBookmarked={isBookmarked}
                />
              </div>
            ) : (
              <>
                {/* Hero — full-width */}
                <HeroCarousel
                  animeList={trending.slice(0, 5)}
                  onPlayEpisode={handlePlayEpisode}
                  onSelectAnime={handleSelectAnime}
                  onToggleBookmark={(a) => handleSaveBookmark(a, 'watching')}
                  isBookmarked={isBookmarked}
                />

                {/* Padded content */}
                <div className="max-w-7xl mx-auto px-4 lg:px-8">
                  <GenreBar selectedGenre={selectedGenre} onSelectGenre={handleSelectGenre} />
                  <ContinueWatching
                    history={history}
                    onPlayEpisode={handlePlayEpisodeById}
                    onRemoveFromHistory={handleRemoveFromHistory}
                  />
                  <TopRankedReel
                    animeList={popular.length > 0 ? popular : SAMPLE_ANIME_LIST}
                    onSelectAnime={handleSelectAnime}
                    onPlayEpisode={handlePlayEpisode}
                    onToggleBookmark={(a) => handleSaveBookmark(a, 'watching')}
                    isBookmarked={isBookmarked}
                  />
                  <AnimeGrid
                    title="Trending This Season"
                    icon="trending"
                    animeList={trending}
                    loading={loading}
                    onSelectAnime={handleSelectAnime}
                    onPlayEpisode={handlePlayEpisode}
                    onToggleBookmark={(a) => handleSaveBookmark(a, 'watching')}
                    isBookmarked={isBookmarked}
                  />
                  <AiringSchedule
                    animeList={trending.length > 0 ? trending : SAMPLE_ANIME_LIST}
                    onSelectAnime={handleSelectAnime}
                    onPlayEpisode={handlePlayEpisode}
                  />
                  <AnimeGrid
                    title="All-Time Popular Series"
                    icon="popular"
                    animeList={popular}
                    loading={loading}
                    onSelectAnime={handleSelectAnime}
                    onPlayEpisode={handlePlayEpisode}
                    onToggleBookmark={(a) => handleSaveBookmark(a, 'watching')}
                    isBookmarked={isBookmarked}
                  />
                </div>
              </>
            )}
          </>
        )}

      </main>

      {/* Footer — Apple style minimal */}
      <footer className="border-t border-white/[0.08] bg-[#111111] py-10 px-6 mt-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <div className="flex items-center gap-1.5 mb-1">
                <span className="text-white font-semibold text-[17px] tracking-[-0.01em]">ryo</span>
                <span className="text-[#a1a1a6] font-light text-[17px]">anime</span>
              </div>
              <p className="text-[12px] text-[#6e6e73]">Free anime streaming. HD quality. Sub & Dub.</p>
            </div>
            <div className="flex items-center gap-6 text-[12px] text-[#6e6e73]">
              <span>© 2026 RYO Anime</span>
              <span>Powered by AniList</span>
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-live inline-block" />
                All servers online
              </span>
            </div>
          </div>
        </div>
      </footer>

      {/* Details Modal */}
      {selectedAnime && (
        <AnimeDetailsModal
          anime={selectedAnime}
          onClose={() => setSelectedAnime(null)}
          onPlayEpisode={(a, ep, isDub) => handlePlayEpisode(a, ep, isDub)}
          onSaveBookmark={handleSaveBookmark}
          currentBookmarkStatus={getBookmarkStatus(selectedAnime.id)}
        />
      )}

      {/* Video Player Modal */}
      {playingEpisode && (
        <VideoPlayerModal
          anime={playingEpisode.anime}
          episodeNumber={playingEpisode.episodeNum}
          isDubDefault={playingEpisode.isDub}
          onClose={() => setPlayingEpisode(null)}
          onSelectEpisode={(epNum) => handlePlayEpisode(playingEpisode.anime, epNum, playingEpisode.isDub)}
        />
      )}

      {/* Watchlist & History Drawer */}
      {isWatchlistOpen && (
        <WatchlistHistoryModal
          bookmarks={bookmarks}
          history={history}
          onClose={() => setIsWatchlistOpen(false)}
          onSelectAnime={handleSelectAnime}
          onPlayEpisode={handlePlayEpisode}
          onRemoveBookmark={handleRemoveBookmark}
        />
      )}

      {/* Filter Modal */}
      {isFilterOpen && (
        <FilterModal
          currentFilters={filters}
          onApplyFilters={handleApplyFilters}
          onClose={() => setIsFilterOpen(false)}
        />
      )}

    </div>
  );
}
