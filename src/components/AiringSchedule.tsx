import React, { useState } from 'react';
import { Anime } from '../types';
import { Calendar, Clock, Play, Sparkles } from 'lucide-react';

interface AiringScheduleProps {
  animeList: Anime[];
  onSelectAnime: (anime: Anime) => void;
  onPlayEpisode: (anime: Anime, epNum: number) => void;
}

const DAYS_OF_WEEK = [
  { key: 'MON', label: 'MONDAY', kanji: '月曜' },
  { key: 'TUE', label: 'TUESDAY', kanji: '火曜' },
  { key: 'WED', label: 'WEDNESDAY', kanji: '水曜' },
  { key: 'THU', label: 'THURSDAY', kanji: '木曜' },
  { key: 'FRI', label: 'FRIDAY', kanji: '金曜' },
  { key: 'SAT', label: 'SATURDAY', kanji: '土曜' },
  { key: 'SUN', label: 'SUNDAY', kanji: '日曜' },
];

export const AiringSchedule: React.FC<AiringScheduleProps> = ({
  animeList,
  onSelectAnime,
  onPlayEpisode,
}) => {
  // Default to today's day of week
  const todayIndex = (new Date().getDay() + 6) % 7; // Monday = 0
  const [selectedDayIndex, setSelectedDayIndex] = useState(todayIndex);

  const selectedDay = DAYS_OF_WEEK[selectedDayIndex];

  // Distribute anime evenly across days for demo/interactive schedule
  const scheduledAnime = animeList.filter((_, idx) => idx % 7 === selectedDayIndex);

  return (
    <section className="my-12 relative p-6 rounded-3xl bg-gradient-to-br from-[#0a0d14] via-[#080a0f] to-black border border-white/10 shadow-2xl backdrop-blur-xl">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center text-white">
            <Calendar className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className="text-lg font-black text-white tracking-wider uppercase font-mono flex items-center gap-2">
              <span>WEEKLY AIRING SCHEDULE</span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white text-black font-extrabold">
                LIVE
              </span>
            </h2>
            <p className="text-xs text-gray-400">Broadcast schedule & upcoming new episodes</p>
          </div>
        </div>

        {/* Days Pill Tab List */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-2 md:pb-0 custom-scrollbar">
          {DAYS_OF_WEEK.map((day, idx) => {
            const isToday = idx === todayIndex;
            const isSelected = idx === selectedDayIndex;

            return (
              <button
                key={day.key}
                onClick={() => setSelectedDayIndex(idx)}
                className={`px-3 py-2 rounded-xl text-xs font-mono font-black transition-all shrink-0 flex flex-col items-center gap-0.5 border cursor-pointer ${
                  isSelected
                    ? 'bg-white text-black border-white shadow-lg'
                    : 'bg-white/5 border-white/10 text-gray-400 hover:text-white hover:bg-white/10'
                }`}
              >
                <div className="flex items-center gap-1">
                  <span>{day.key}</span>
                  {isToday && <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />}
                </div>
                <span className="text-[9px] opacity-70 font-sans">{day.kanji}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Schedule Items List */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {scheduledAnime.length > 0 ? (
          scheduledAnime.map((anime, idx) => {
            const nextEp = anime.currentEpisode ? anime.currentEpisode + 1 : 1;
            const mockHours = (idx * 3 + 14) % 24;
            const timeStr = `${mockHours.toString().padStart(2, '0')}:30 JST`;

            return (
              <div
                key={anime.id}
                onClick={() => onSelectAnime(anime)}
                className="group p-3 rounded-2xl bg-white/5 border border-white/10 hover:border-white/25 hover:bg-white/10 transition-all flex items-center gap-3 cursor-pointer"
              >
                {/* Poster */}
                <div className="relative w-16 h-20 rounded-xl overflow-hidden shrink-0 bg-black/50 border border-white/10">
                  <img src={anime.poster} alt={anime.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
                  <div className="absolute inset-0 bg-black/30 group-hover:bg-transparent transition-colors" />
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-1 mb-1">
                    <span className="text-[10px] font-mono font-bold text-[#6e6e73] flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      <span>{timeStr}</span>
                    </span>
                    <span className="text-[10px] font-mono font-extrabold px-1.5 py-0.5 rounded bg-white/10 text-gray-300">
                      EP {nextEp}
                    </span>
                  </div>

                  <h4 className="text-xs font-extrabold text-white group-hover:text-[#a1a1a6] transition-colors truncate">
                    {anime.title}
                  </h4>
                  <p className="text-[11px] text-gray-400 truncate mt-0.5">
                    {anime.genres.slice(0, 2).join(' • ')}
                  </p>
                </div>

                {/* Quick Play Icon */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onPlayEpisode(anime, Math.max(1, (anime.currentEpisode || 1)));
                  }}
                  className="w-9 h-9 rounded-xl bg-white/10 group-hover:bg-white/20 text-white flex items-center justify-center shrink-0 border border-white/15 transition-all cursor-pointer"
                  title="Watch Latest Episode"
                >
                  <Play className="w-4 h-4 fill-white ml-0.5" />
                </button>
              </div>
            );
          })
        ) : (
          <div className="col-span-full p-8 text-center text-xs font-mono text-gray-400">
            No broadcast releases scheduled for {selectedDay.label}. Check other days!
          </div>
        )}
      </div>
    </section>
  );
};
