import React, { useState } from 'react';
import { ACHIEVEMENTS, AVATARS, getRankForXp } from '../data/achievements';
import { RetroAvatar } from './RetroAvatar';
import { RetroIcon } from './RetroIcon';
import { ALL_QUIZZES, ALL_TASKS, ALL_THEORY_IDS, CATEGORY_META, COURSE_MAP, CURRICULUM } from '../data/curriculum';
import { AppRoute, StudentProfile } from '../types';
import { Edit3, Flame, LogOut, Save, Trophy } from 'lucide-react';

interface CabinetViewProps {
  profile: StudentProfile;
  onNavigate: (route: AppRoute) => void;
  onUpdateMeta: (name: string, avatar: string) => void;
  onLogout: () => void;
}

export const CabinetView: React.FC<CabinetViewProps> = ({
  profile,
  onNavigate,
  onUpdateMeta,
  onLogout,
}) => {
  const [editing, setEditing] = useState(false);
  const [editAvatar, setEditAvatar] = useState(profile.avatar);

  const { current: rank, next: nextRank, progressPercent } = getRankForXp(profile.xp);

  const mathSolved = profile.solvedTaskIds.filter((id) => ALL_TASKS.find((t) => t.id === id)?.isMath).length;
  const totalMath = ALL_TASKS.filter((t) => t.isMath).length;
  const starredSolved = profile.solvedTaskIds.filter((id) => ALL_TASKS.find((t) => t.id === id)?.isStarred).length;
  const totalStarred = ALL_TASKS.filter((t) => t.isStarred).length;
  const nonMathSolved = profile.solvedTaskIds.length - mathSolved;
  const totalNonMath = ALL_TASKS.length - totalMath;

  const quizAccuracy =
    profile.quizAttempts > 0 ? Math.round((profile.quizCorrectFirstTry / profile.quizAttempts) * 100) : 100;

  const handleSaveMeta = () => {
    onUpdateMeta(profile.name, editAvatar);
    setEditing(false);
  };

  return (
    <div className="space-y-4">
      {/* Top Profile Card Window */}
      <div className="retro-window">
        <div className="retro-titlebar retro-titlebar-purple">
          <div className="flex items-center gap-2">
            <RetroIcon icon="user" size={16} />
            <span>Личный кабинет программиста — {profile.name}</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="retro-win-ctrl">_</span>
            <span className="retro-win-ctrl">□</span>
          </div>
        </div>

        <div className="p-4 flex flex-col lg:flex-row gap-4 justify-between items-start lg:items-center">
          <div className="flex items-center gap-4 w-full lg:w-auto">
            <div className="w-20 h-20 retro-inset flex items-center justify-center shrink-0">
              <RetroAvatar avatar={editing ? editAvatar : profile.avatar} size={60} />
            </div>
            <div className="flex-1 min-w-0">
              {editing ? (
                <div className="space-y-2">
                  <div className="text-xs font-bold text-accent-cyan">Выбери ретро-аватар 80–90-х:</div>
                  <div className="flex flex-wrap gap-1.5">
                    {AVATARS.map((a) => (
                      <button
                        key={a.id}
                        type="button"
                        title={a.label}
                        onClick={() => setEditAvatar(a.id)}
                        className={`w-10 h-10 border flex items-center justify-center cursor-pointer ${
                          editAvatar === a.id ? 'retro-btn-primary' : 'retro-inset'
                        }`}
                      >
                        <RetroAvatar avatar={a.id} size={28} title={a.label} />
                      </button>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <button type="button" onClick={handleSaveMeta} className="retro-btn retro-btn-success">
                      <Save size={14} /> Сохранить
                    </button>
                    <button type="button" onClick={() => setEditing(false)} className="retro-btn">
                      Отмена
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-xl font-bold text-black">{profile.name}</h2>
                    <span className="retro-tag text-[#000080]">
                      <RetroIcon icon={rank.icon} size={14} /> Уровень {rank.level}: {rank.title}
                    </span>
                    <span className="retro-tag text-[#AA0000]">
                      <RetroIcon icon="fire" size={13} /> Серия: {profile.streakDays} дн.
                    </span>
                  </div>

                  {/* XP Bar */}
                  <div className="mt-2.5 max-w-md">
                    <div className="flex justify-between text-xs mb-1 font-bold">
                      <span className="text-[#800080]">{profile.xp} XP</span>
                      <span className="text-[#404040]">
                        {nextRank ? `До «${nextRank.title}»: ${nextRank.minXp - profile.xp} XP` : 'Максимальный ранг!'}
                      </span>
                    </div>
                    <div className="retro-progress-track">
                      <div className="retro-progress-fill retro-progress-fill-purple" style={{ width: `${progressPercent}%` }} />
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Profile Actions (No export/import/delete for students!) */}
          <div className="flex flex-wrap gap-2 w-full lg:w-auto">
            {!editing && (
              <button type="button" onClick={() => setEditing(true)} className="retro-btn min-h-[40px]">
                <Edit3 size={14} /> Сменить аватар
              </button>
            )}
            <button type="button" onClick={onLogout} className="retro-btn retro-btn-danger min-h-[40px]">
              <LogOut size={14} /> Выйти из кабинета
            </button>
          </div>
        </div>
      </div>

      {/* Key Statistics Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="retro-window p-3">
          <div className="text-xs text-dim uppercase font-bold">Задач решено</div>
          <div className="text-2xl font-code font-bold text-accent-green mt-1">
            {profile.solvedTaskIds.length}{' '}
            <span className="text-sm text-dim">/ {ALL_TASKS.length}</span>
          </div>
          <div className="text-[11px] text-accent-cyan font-bold mt-1">
            ★ Со звёздочкой: {starredSolved}/{totalStarred}
          </div>
          <div className="text-[10px] text-dim mt-0.5 flex items-center gap-1.5 flex-wrap">
            <span className="inline-flex items-center gap-1"><RetroIcon icon="abacus" size={12} /> Матем: {mathSolved}/{totalMath}</span>
            <span>•</span>
            <span className="inline-flex items-center gap-1"><RetroIcon icon="palette" size={12} /> Без: {nonMathSolved}/{totalNonMath}</span>
          </div>
        </div>

        <div className="retro-window p-3">
          <div className="text-xs text-[#404040] uppercase font-bold">Тестов пройдено</div>
          <div className="text-2xl font-code font-bold text-[#800080] mt-1">
            {profile.solvedQuizIds.length}{' '}
            <span className="text-sm text-[#606060]">/ {ALL_QUIZZES.length}</span>
          </div>
          <div className="text-[11px] text-[#008000] font-bold mt-1">Точность ответов: {quizAccuracy}%</div>
        </div>

        <div className="retro-window p-3">
          <div className="text-xs text-[#404040] uppercase font-bold">Теории изучено</div>
          <div className="text-2xl font-code font-bold text-[#000080] mt-1">
            {profile.completedTheoryIds.length}{' '}
            <span className="text-sm text-[#606060]">/ {ALL_THEORY_IDS.length}</span>
          </div>
          <div className="text-[11px] text-[#404040] font-bold mt-1">Запусков Python: {profile.codeRuns}</div>
        </div>

        <div className="retro-window p-3">
          <div className="text-xs text-[#404040] uppercase font-bold">Бейджи</div>
          <div className="text-2xl font-code font-bold text-[#800000] mt-1">
            {profile.unlockedAchievements.length}{' '}
            <span className="text-sm text-[#606060]">/ {ACHIEVEMENTS.length}</span>
          </div>
          <div className="text-[11px] text-[#800080] font-bold mt-1">Всего опыта: {profile.xp} XP</div>
        </div>
      </div>

      {/* Two-Column: Module Progress & Activity Log */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="retro-window">
          <div className="retro-titlebar">
            <span className="inline-flex items-center gap-2"><RetroIcon icon="chart" size={16} /> Статистика по всем {CURRICULUM.length} модулям</span>
          </div>
          <div className="p-3 space-y-2.5">
            {CURRICULUM.map((m) => {
              const tDone = m.theory.filter((t) => profile.completedTheoryIds.includes(t.id)).length;
              const qDone = m.quizzes.filter((q) => profile.solvedQuizIds.includes(q.id)).length;
              const kDone = m.tasks.filter((k) => profile.solvedTaskIds.includes(k.id)).length;
              const total = m.theory.length + m.quizzes.length + m.tasks.length;
              const done = tDone + qDone + kDone;
              const pct = Math.round((done / total) * 100);
              return (
                <div
                  key={m.id}
                  onClick={() => onNavigate({ page: 'module', moduleId: m.id, tab: 'theory' })}
                  className="retro-inset p-2.5 cursor-pointer hover:bg-[#FFFFEE]"
                >
                  <div className="flex items-center justify-between gap-2 text-xs mb-1">
                    <span className="font-bold text-black truncate inline-flex items-center gap-1.5">
                      <RetroIcon icon={m.icon} size={15} /> [{m.courseId ? COURSE_MAP[m.courseId].shortTitle : 'Python'}] М{m.number}: {m.title}
                    </span>
                    <span className="font-code text-[#008000] font-bold shrink-0">{pct}%</span>
                  </div>
                  <div className="retro-progress-track !h-3.5">
                    <div
                      className="retro-progress-fill retro-progress-fill-green"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <div className="flex flex-wrap gap-3 text-[11px] text-dim font-bold mt-1">
                    <span>Теория: {tDone}/{m.theory.length}</span>
                    <span>Тесты: {qDone}/{m.quizzes.length}</span>
                    <span>Задачи: {kDone}/{m.tasks.length}</span>
                    <span className="text-accent-amber">
                      Контр.: {profile.examResults?.[m.exam.id] ? `Оц. ${profile.examResults[m.exam.id].grade}` : '—'}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="space-y-4">
          <div className="retro-window">
            <div className="retro-titlebar retro-titlebar-teal">
              <span className="inline-flex items-center gap-2"><RetroIcon icon="target" size={16} /> Статистика по темам задач</span>
            </div>
            <div className="p-3 space-y-2">
              {(['math', 'strings', 'logic', 'games', 'art'] as const).map((cat) => {
                const catTasks = ALL_TASKS.filter((t) => t.category === cat);
                const solved = catTasks.filter((t) => profile.solvedTaskIds.includes(t.id)).length;
                const pct = catTasks.length ? Math.round((solved / catTasks.length) * 100) : 0;
                const meta = CATEGORY_META[cat];
                return (
                  <div key={cat} className="flex items-center gap-3 text-xs">
                    <span className="w-36 shrink-0 font-bold text-[#000080] inline-flex items-center gap-1.5">
                      <RetroIcon icon={meta.icon} size={15} /> {meta.label}
                    </span>
                    <div className="retro-progress-track flex-1 !h-3.5">
                      <div className="retro-progress-fill" style={{ width: `${pct}%` }} />
                    </div>
                    <span className="font-code font-bold w-12 text-right text-black">
                      {solved}/{catTasks.length}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="retro-window">
            <div className="retro-titlebar retro-titlebar-inactive">
              <span className="inline-flex items-center gap-2"><RetroIcon icon="book" size={16} /> Журнал последних событий</span>
            </div>
            <div className="p-3 max-h-64 overflow-y-auto space-y-1.5">
              {profile.activityLog.length === 0 ? (
                <div className="text-xs text-[#404040] p-2">Пока пусто — начни с первого модуля!</div>
              ) : (
                profile.activityLog.slice(0, 15).map((item) => (
                  <div
                    key={item.id}
                    className="retro-inset px-2.5 py-1.5 flex items-center justify-between gap-2 text-xs"
                  >
                    <span className="text-black truncate">{item.title}</span>
                    {item.xpGained > 0 && (
                      <span className="font-code text-[#008000] font-bold shrink-0">+{item.xpGained} XP</span>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Achievements Showcase */}
      <div className="retro-window">
        <div className="retro-titlebar">
          <div className="flex items-center gap-2">
            <RetroIcon icon="trophy" size={16} />
            <span>Коллекция достижений ({profile.unlockedAchievements.length} / {ACHIEVEMENTS.length})</span>
          </div>
        </div>
        <div className="p-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
          {ACHIEVEMENTS.map((ach) => {
            const unlocked = profile.unlockedAchievements.includes(ach.id);
            return (
              <div
                key={ach.id}
                className={`retro-inset p-3 flex items-start gap-2.5 ${
                  unlocked ? 'bg-[#FFFFEE]' : 'opacity-60 grayscale bg-[#E0E0E0]'
                }`}
              >
                <div className="shrink-0 mt-0.5"><RetroIcon icon={ach.icon} size={26} /></div>
                <div className="min-w-0">
                  <div className="font-bold text-xs text-[#000080]">
                    {ach.title}
                  </div>
                  <div className="text-[11px] text-black mt-0.5">{ach.description}</div>
                  <div className="text-[10px] font-code font-bold text-[#008000] mt-1">
                    {unlocked ? '✔ ПОЛУЧЕНО' : `Цель: ${ach.conditionText}`}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
