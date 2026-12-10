import React, { useMemo } from 'react';
import { getRankForXp } from '../data/achievements';
import { RetroAvatar } from './RetroAvatar';
import { RetroIcon } from './RetroIcon';
import { ALL_QUIZZES, ALL_TASKS, ALL_THEORY_IDS, CURRICULUM, DAILY_TIPS } from '../data/curriculum';
import { AppRoute, StudentProfile } from '../types';

interface HomeViewProps {
  profile: StudentProfile;
  onNavigate: (route: AppRoute) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({ profile, onNavigate }) => {
  const rankInfo = getRankForXp(profile.xp);
  const tip = useMemo(() => DAILY_TIPS[new Date().getDate() % DAILY_TIPS.length], []);

  const totalItems = ALL_THEORY_IDS.length + ALL_QUIZZES.length + ALL_TASKS.length;
  const totalDone =
    profile.completedTheoryIds.length + profile.solvedQuizIds.length + profile.solvedTaskIds.length;
  const overallPercent = Math.round((totalDone / totalItems) * 100);
  const xpDigits = String(profile.xp).padStart(4, '0').split('');

  return (
    <div className="space-y-4">
      {/* Retro Hero Portal Window */}
      <div className="retro-window">
        <div className="retro-titlebar">
          <div className="flex items-center gap-2">
            <RetroIcon icon="computer" size={18} />
            <span>UspehCode — Главная</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="retro-win-ctrl">_</span>
            <span className="retro-win-ctrl">□</span>
            <span className="retro-win-ctrl">×</span>
          </div>
        </div>

        <div className="p-4 flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
          <div className="flex items-center gap-3.5">
            <div className="w-16 h-16 retro-inset flex items-center justify-center shrink-0">
              <RetroAvatar avatar={profile.avatar} size={48} />
            </div>
            <div>
              <h1 className="text-lg sm:text-xl font-bold text-black">
                Привет, <span className="text-[#000080] underline">{profile.name}</span>!
              </h1>
              <div className="text-xs text-[#008000] font-bold mt-0.5 flex items-center gap-1.5">
                <RetroIcon icon={rankInfo.current.icon} size={16} />
                <span>{rankInfo.current.title} (Уровень {rankInfo.current.level})</span>
              </div>
              <div className="mt-1.5 flex items-center gap-2">
                <span className="text-[11px] font-code font-bold text-[#404040]">СЧЁТЧИК XP:</span>
                <div className="inline-flex gap-0.5">
                  {xpDigits.map((d, i) => (
                    <span key={i} className="retro-counter-digit">
                      {d}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="w-full lg:w-72 space-y-2">
            <div className="flex justify-between text-xs font-code font-bold">
              <span className="text-[#404040]">Общий прогресс курса:</span>
              <span className="text-[#000080]">{overallPercent}%</span>
            </div>
            <div className="retro-progress-track">
              <div
                className="retro-progress-fill retro-progress-fill-green"
                style={{ width: `${overallPercent}%` }}
              />
            </div>
            <div className="flex gap-2 pt-1">
              <button
                type="button"
                onClick={() => onNavigate({ page: 'playground' })}
                className="retro-btn retro-btn-purple flex-1 min-h-[40px] text-xs"
              >
                <RetroIcon icon="flask" size={15} /> Песочница
              </button>
              <button
                type="button"
                onClick={() => onNavigate({ page: 'cabinet' })}
                className="retro-btn flex-1 min-h-[40px] text-xs"
              >
                <RetroIcon icon="chart" size={15} /> Мой кабинет
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Stats Strip */}
      <div className="grid grid-cols-3 gap-2 sm:gap-3">
        <div className="retro-window p-2.5 sm:p-3 flex items-center justify-between">
          <div>
            <div className="text-[11px] text-[#404040] uppercase font-bold">Теория</div>
            <div className="font-code text-base sm:text-xl font-bold text-[#000080]">
              {profile.completedTheoryIds.length}/{ALL_THEORY_IDS.length}
            </div>
          </div>
          <RetroIcon icon="book" size={26} className="hidden sm:block" />
        </div>
        <div
          onClick={() => onNavigate({ page: 'all-quizzes' })}
          className="retro-window p-2.5 sm:p-3 flex items-center justify-between cursor-pointer hover:bg-[#D4D0C8]"
        >
          <div>
            <div className="text-[11px] text-[#404040] uppercase font-bold">Тесты</div>
            <div className="font-code text-base sm:text-xl font-bold text-[#800080]">
              {profile.solvedQuizIds.length}/{ALL_QUIZZES.length}
            </div>
          </div>
          <RetroIcon icon="pencil" size={26} className="hidden sm:block" />
        </div>
        <div
          onClick={() => onNavigate({ page: 'all-tasks' })}
          className="retro-window p-2.5 sm:p-3 flex items-center justify-between cursor-pointer hover:bg-[#D4D0C8]"
        >
          <div>
            <div className="text-[11px] text-[#404040] uppercase font-bold">Задачи</div>
            <div className="font-code text-base sm:text-xl font-bold text-[#008000]">
              {profile.solvedTaskIds.length}/{ALL_TASKS.length}
            </div>
          </div>
          <RetroIcon icon="computer" size={26} className="hidden sm:block" />
        </div>
      </div>

      {/* 8 Learning Modules Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {CURRICULUM.map((mod) => {
          const tDone = mod.theory.filter((t) => profile.completedTheoryIds.includes(t.id)).length;
          const qDone = mod.quizzes.filter((q) => profile.solvedQuizIds.includes(q.id)).length;
          const kDone = mod.tasks.filter((k) => profile.solvedTaskIds.includes(k.id)).length;
          const total = mod.theory.length + mod.quizzes.length + mod.tasks.length;
          const done = tDone + qDone + kDone;
          const pct = Math.round((done / total) * 100);
          const isCompleted = done === total;

          return (
            <div key={mod.id} className="retro-window flex flex-col">
              <div className={`retro-titlebar ${isCompleted ? 'retro-titlebar-teal' : ''}`}>
                <div className="flex items-center gap-2 min-w-0">
                  <RetroIcon icon={mod.icon} size={18} />
                  <span className="truncate">
                    Модуль {mod.number}: {mod.title}
                  </span>
                </div>
                <span className="font-code text-xs bg-black text-[#FFFF00] px-1.5 py-0.5 shrink-0">
                  {isCompleted ? '★ 100%' : `${pct}%`}
                </span>
              </div>

              <div className="p-3.5 flex-1 flex flex-col justify-between gap-3">
                <div>
                  <p className="text-xs sm:text-sm text-black">{mod.subtitle}</p>
                  <div className="retro-progress-track mt-2.5 !h-4">
                    <div
                      className={`retro-progress-fill ${isCompleted ? 'retro-progress-fill-green' : ''}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>

                {/* Direct Jump Buttons (including Timed Exam!) */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                  <button
                    type="button"
                    onClick={() => onNavigate({ page: 'module', moduleId: mod.id, tab: 'theory' })}
                    className="retro-btn min-h-[42px] !px-1.5 text-[11px] flex-col !gap-0.5"
                  >
                    <span className="text-accent-cyan inline-flex items-center gap-1"><RetroIcon icon="book" size={14} /> Теория</span>
                    <span className="font-code text-[10px] text-dim">
                      {tDone}/{mod.theory.length}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate({ page: 'module', moduleId: mod.id, tab: 'quizzes' })}
                    className="retro-btn min-h-[42px] !px-1.5 text-[11px] flex-col !gap-0.5"
                  >
                    <span className="text-accent-pink inline-flex items-center gap-1"><RetroIcon icon="pencil" size={14} /> Тесты</span>
                    <span className="font-code text-[10px] text-dim">
                      {qDone}/{mod.quizzes.length}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate({ page: 'module', moduleId: mod.id, tab: 'tasks' })}
                    className="retro-btn min-h-[42px] !px-1.5 text-[11px] flex-col !gap-0.5"
                  >
                    <span className="text-accent-green inline-flex items-center gap-1"><RetroIcon icon="computer" size={14} /> Задачи</span>
                    <span className="font-code text-[10px] text-dim">
                      {kDone}/{mod.tasks.length}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate({ page: 'module', moduleId: mod.id, tab: 'exam' })}
                    className="retro-btn min-h-[42px] !px-1.5 text-[11px] flex-col !gap-0.5"
                  >
                    <span className="text-accent-amber inline-flex items-center gap-1"><RetroIcon icon="clock" size={14} /> Контр.</span>
                    <span className="font-code text-[10px] text-dim">
                      {profile.examResults?.[mod.exam.id]
                        ? `Оц. ${profile.examResults[mod.exam.id].grade}`
                        : `${mod.exam.durationMinutes} мин`}
                    </span>
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
