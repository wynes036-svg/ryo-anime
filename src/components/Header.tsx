import React, { useState } from 'react';
import { Search, Bookmark, History, SlidersHorizontal, X } from 'lucide-react';
import { AppPage } from '../App';

interface HeaderProps {
  onSearch: (query: string) => void;
  onOpenWatchlist: () => void;
  onOpenHistory: () => void;
  onOpenFilter: () => void;
  currentPage: AppPage;
  onNavigate: (page: AppPage) => void;
}

const NAV_LINKS: { label: string; page: AppPage }[] = [
  { label: 'Home',          page: 'home'        },
  { label: 'Browse',        page: 'browse'      },
  { label: 'New & Popular', page: 'new-popular' },
  { label: 'My List',       page: 'mylist'      },
];

export const Header: React.FC<HeaderProps> = ({
  onSearch, onOpenWatchlist, onOpenHistory, onOpenFilter, currentPage, onNavigate,
}) => {
  const [q, setQ]               = useState('');
  const [searchOpen, setSearchOpen] = useState(false);

  const clear = () => {
    setQ('');
    onSearch('');
    setSearchOpen(false);
    onNavigate('home');
  };

  const handleNav = (page: AppPage) => {
    setQ('');
    onSearch('');
    if (page === 'mylist') { onOpenWatchlist(); return; }
    onNavigate(page);
  };

  return (
    <header className="sticky top-0 z-40 bg-gradient-to-b from-black/85 to-transparent backdrop-blur-md border-b border-transparent">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 h-14 flex items-center justify-between gap-6">

        {/* Logo */}
        <button onClick={clear} className="flex items-center gap-2 cursor-pointer group shrink-0">
          <div className="w-7 h-7 rounded-lg bg-white flex items-center justify-center group-hover:bg-gray-200 transition-colors">
            <span className="text-black font-black text-[13px] leading-none tracking-tighter">R</span>
          </div>
          <span className="text-white font-semibold text-[17px] tracking-[-0.01em] hidden sm:block">
            RYO<span className="text-[#a1a1a6] font-light"> anime</span>
          </span>
        </button>

        {/* Nav links */}
        <nav className="hidden lg:flex items-center gap-0.5 flex-1 justify-center">
          {NAV_LINKS.map(({ label, page }) => {
            const active = currentPage === page;
            return (
              <button
                key={page}
                onClick={() => handleNav(page)}
                className={`px-4 py-2 rounded-lg text-[14px] font-medium transition-all cursor-pointer ${
                  active
                    ? 'text-white bg-white/[0.1]'
                    : 'text-[#a1a1a6] hover:text-white hover:bg-white/[0.07]'
                }`}
              >
                {label}
              </button>
            );
          })}
        </nav>

        {/* Right icons */}
        <div className="flex items-center gap-1">
          {searchOpen ? (
            <div className="flex items-center gap-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6e6e73] pointer-events-none" />
                <input
                  autoFocus
                  type="text"
                  placeholder="Titles, genres, studios…"
                  value={q}
                  onChange={e => { setQ(e.target.value); onSearch(e.target.value); }}
                  className="w-60 bg-[#1c1c1e] text-[14px] text-white placeholder-[#6e6e73] rounded-xl pl-9 pr-8 py-2 border border-white/[0.1] focus:border-white/25 focus:outline-none transition-all"
                />
                {q && (
                  <button onClick={clear} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6e6e73] hover:text-white cursor-pointer">
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
              <button
                onClick={() => { setSearchOpen(false); clear(); }}
                className="text-[#a1a1a6] hover:text-white text-[13px] font-medium cursor-pointer transition-colors whitespace-nowrap"
              >
                Cancel
              </button>
            </div>
          ) : (
            <>
              <HBtn onClick={() => setSearchOpen(true)} title="Search">
                <Search className="w-[18px] h-[18px]" />
              </HBtn>
              <HBtn onClick={onOpenFilter} title="Filters">
                <SlidersHorizontal className="w-[18px] h-[18px]" />
              </HBtn>
              <HBtn onClick={onOpenWatchlist} title="My List">
                <Bookmark className="w-[18px] h-[18px]" />
              </HBtn>
              <HBtn onClick={onOpenHistory} title="History">
                <History className="w-[18px] h-[18px]" />
              </HBtn>
            </>
          )}
        </div>
      </div>

      {/* Mobile search bar */}
      {!searchOpen && (
        <div className="lg:hidden px-6 pb-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6e6e73] pointer-events-none" />
            <input
              type="text"
              placeholder="Search anime…"
              value={q}
              onChange={e => { setQ(e.target.value); onSearch(e.target.value); }}
              className="w-full bg-[#1c1c1e] text-[14px] text-white placeholder-[#6e6e73] rounded-xl pl-9 pr-4 py-2 border border-white/[0.08] focus:outline-none focus:border-white/20 transition-all"
            />
          </div>
        </div>
      )}

      {/* Mobile nav row */}
      <div className="lg:hidden flex items-center gap-1 px-4 pb-3 overflow-x-auto no-scrollbar">
        {NAV_LINKS.map(({ label, page }) => {
          const active = currentPage === page;
          return (
            <button
              key={page}
              onClick={() => handleNav(page)}
              className={`shrink-0 px-3.5 py-1.5 rounded-full text-[13px] font-medium transition-all cursor-pointer ${
                active
                  ? 'bg-white text-black'
                  : 'bg-[#1c1c1e] text-[#a1a1a6] border border-white/[0.07] hover:text-white'
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>
    </header>
  );
};

const HBtn: React.FC<{ onClick: () => void; title: string; children: React.ReactNode }> = ({
  onClick, title, children,
}) => (
  <button
    onClick={onClick}
    title={title}
    className="w-9 h-9 flex items-center justify-center rounded-full text-[#a1a1a6] hover:text-white hover:bg-white/[0.08] transition-all cursor-pointer"
  >
    {children}
  </button>
);
