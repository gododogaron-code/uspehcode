import React, { useEffect, useState } from 'react';
import { getRankForXp } from '../data/achievements';
import { COURSE_MAP, COURSES, getModulesByCourse } from '../data/curriculum';
import { playClick } from '../services/retroSound';
import { AppRoute, CourseId, StudentProfile } from '../types';
import { RetroAvatar } from './RetroAvatar';
import { RetroIcon } from './RetroIcon';

interface HomeViewProps {
  profile: StudentProfile;
  onNavigate: (route: AppRoute) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({ profile, onNavigate }) => {
  const [activeCourseId, setActiveCourseId] = useState<CourseId>(profile.courseId ?? 'zero');

  useEffect(() => {
    if (profile.courseId) {
      setActiveCourseId(profile.courseId);
    }
  }, [profile.id, profile.courseId]);

  const rankInfo = getRankForXp(profile.xp);
  const xpDigits = String(profile.xp).padStart(4, '0').split('');

  const activeCourse = COURSE_MAP[activeCourseId];
  const courseModules = getModulesByCourse(activeCourseId);

  const courseTheoryIds = courseModules.flatMap((m) => m.theory.map((t) => t.id));
  const courseQuizIds = courseModules.flatMap((m) => m.quizzes.map((q) => q.id));
  const courseTaskIds = courseModules.flatMap((m) => m.tasks.map((t) => t.id));

  const cTheoryDone = courseTheoryIds.filter((id) => profile.completedTheoryIds.includes(id)).length;
  const cQuizDone = courseQuizIds.filter((id) => profile.solvedQuizIds.includes(id)).length;
  const cTaskDone = courseTaskIds.filter((id) => profile.solvedTaskIds.includes(id)).length;

  const courseTotal = courseTheoryIds.length + courseQuizIds.length + courseTaskIds.length;
  const courseDone = cTheoryDone + cQuizDone + cTaskDone;
  const coursePercent = courseTotal > 0 ? Math.round((courseDone / courseTotal) * 100) : 0;

  const handleSelectCourse = (cid: CourseId) => {
    playClick();
    setActiveCourseId(cid);
  };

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
                <span>
                  {rankInfo.current.title} (Уровень {rankInfo.current.level})
                </span>
              </div>
              <div className="mt-1.5 flex items-center gap-2 flex-wrap">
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
              <span className="text-[#404040]">Прогресс «{activeCourse.shortTitle}»:</span>
              <span className="text-[#000080]">{coursePercent}%</span>
            </div>
            <div className="retro-progress-track">
              <div
                className="retro-progress-fill retro-progress-fill-green"
                style={{ width: `${coursePercent}%` }}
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

      {/* 3-Course Selector Window (Zero / Pre-Beginner / Beginner) */}
      <div className="retro-window">
        <div className="retro-titlebar retro-titlebar-purple">
          <div className="flex items-center gap-2">
            <RetroIcon icon="grad" size={16} />
            <span>Выбор учебной программы (3 курса)</span>
          </div>
          <span className="font-code text-[11px] hidden sm:inline">
            ТЕКУЩИЙ: {activeCourse.shortTitle.toUpperCase()}
          </span>
        </div>

        <div className="p-3 space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
            {COURSES.map((c) => {
              const mods = getModulesByCourse(c.id);
              const tIds = mods.flatMap((m) => m.theory.map((t) => t.id));
              const qIds = mods.flatMap((m) => m.quizzes.map((q) => q.id));
              const kIds = mods.flatMap((m) => m.tasks.map((k) => k.id));
              const tot = tIds.length + qIds.length + kIds.length;
              const dn =
                tIds.filter((id) => profile.completedTheoryIds.includes(id)).length +
                qIds.filter((id) => profile.solvedQuizIds.includes(id)).length +
                kIds.filter((id) => profile.solvedTaskIds.includes(id)).length;
              const pct = tot > 0 ? Math.round((dn / tot) * 100) : 0;
              const isSelected = c.id === activeCourseId;
              const isAssigned = (profile.courseId ?? 'zero') === c.id;

              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => handleSelectCourse(c.id)}
                  className={`retro-btn !normal-case flex-col items-stretch text-left p-3 min-h-[104px] gap-1.5 ${
                    isSelected ? 'retro-btn-primary' : ''
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 w-full">
                    <span className="inline-flex items-center gap-1.5 font-bold text-xs sm:text-sm">
                      <RetroIcon icon={c.icon} size={16} />
                      <span>{c.shortTitle}</span>
                    </span>
                    <span className="font-code text-[10px] px-1.5 py-0.5 bg-black text-[#FFFF00] shrink-0">
                      {isAssigned ? '★ МОЙ КУРС' : c.badge}
                    </span>
                  </div>
                  <div className="text-[11px] opacity-90 line-clamp-2 font-normal">
                    {c.subtitle}
                  </div>
                  <div className="mt-auto pt-1 flex items-center justify-between text-[10px] font-code w-full">
                    <span>{mods.length} мод. • {kIds.length} задач</span>
                    <span>{pct}%</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Course Banner */}
          <div className="retro-inset p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <div className="font-bold text-xs sm:text-sm text-accent-cyan flex items-center gap-1.5">
                <RetroIcon icon={activeCourse.icon} size={16} />
                <span>{activeCourse.title}</span>
              </div>
              <p className="text-xs mt-0.5 opacity-90">{activeCourse.description}</p>
            </div>
            <div className="flex gap-2 shrink-0 font-code text-xs">
              <span className="retro-tag">Теория: {cTheoryDone}/{courseTheoryIds.length}</span>
              <span className="retro-tag">Тесты: {cQuizDone}/{courseQuizIds.length}</span>
              <span className="retro-tag">Задачи: {cTaskDone}/{courseTaskIds.length}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Modules Grid for Selected Course */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {courseModules.map((mod) => {
          const tDone = mod.theory.filter((t) => profile.completedTheoryIds.includes(t.id)).length;
          const qDone = mod.quizzes.filter((q) => profile.solvedQuizIds.includes(q.id)).length;
          const kDone = mod.tasks.filter((k) => profile.solvedTaskIds.includes(k.id)).length;
          const total = mod.theory.length + mod.quizzes.length + mod.tasks.length;
          const done = tDone + qDone + kDone;
          const pct = total > 0 ? Math.round((done / total) * 100) : 0;
          const isCompleted = total > 0 && done === total;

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
                    <span className="text-accent-cyan inline-flex items-center gap-1">
                      <RetroIcon icon="book" size={14} /> Теория
                    </span>
                    <span className="font-code text-[10px] text-dim">
                      {tDone}/{mod.theory.length}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate({ page: 'module', moduleId: mod.id, tab: 'quizzes' })}
                    className="retro-btn min-h-[42px] !px-1.5 text-[11px] flex-col !gap-0.5"
                  >
                    <span className="text-accent-pink inline-flex items-center gap-1">
                      <RetroIcon icon="pencil" size={14} /> Тесты
                    </span>
                    <span className="font-code text-[10px] text-dim">
                      {qDone}/{mod.quizzes.length}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate({ page: 'module', moduleId: mod.id, tab: 'tasks' })}
                    className="retro-btn min-h-[42px] !px-1.5 text-[11px] flex-col !gap-0.5"
                  >
                    <span className="text-accent-green inline-flex items-center gap-1">
                      <RetroIcon icon="computer" size={14} /> Задачи
                    </span>
                    <span className="font-code text-[10px] text-dim">
                      {kDone}/{mod.tasks.length}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate({ page: 'module', moduleId: mod.id, tab: 'exam' })}
                    className="retro-btn min-h-[42px] !px-1.5 text-[11px] flex-col !gap-0.5"
                  >
                    <span className="text-accent-amber inline-flex items-center gap-1">
                      <RetroIcon icon="clock" size={14} /> Контр.
                    </span>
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
