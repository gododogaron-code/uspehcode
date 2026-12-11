import React, { useMemo, useState } from 'react';
import { ALL_TASKS, CATEGORY_META, COURSE_MAP, COURSES, CURRICULUM } from '../data/curriculum';
import { AppRoute, CourseId, StudentProfile, TaskCategory } from '../types';
import { RetroIcon } from './RetroIcon';
import { CheckCircle2, Filter } from 'lucide-react';

interface AllTasksCatalogProps {
  profile: StudentProfile;
  onNavigate: (route: AppRoute) => void;
}

export const AllTasksCatalog: React.FC<AllTasksCatalogProps> = ({ profile, onNavigate }) => {
  const [courseFilter, setCourseFilter] = useState<'all' | CourseId>(profile.courseId ?? 'all');
  const [mathFilter, setMathFilter] = useState<'all' | 'math' | 'non-math' | 'starred'>('all');
  const [catFilter, setCatFilter] = useState<'all' | TaskCategory>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'todo' | 'done'>('all');

  const courseModuleIds = useMemo(() => {
    if (courseFilter === 'all') return null;
    return new Set(CURRICULUM.filter((m) => m.courseId === courseFilter).map((m) => m.id));
  }, [courseFilter]);

  const filtered = useMemo(() => {
    return ALL_TASKS.filter((t) => {
      if (courseModuleIds && !courseModuleIds.has(t.moduleId)) return false;
      if (mathFilter === 'math' && !t.isMath) return false;
      if (mathFilter === 'non-math' && t.isMath) return false;
      if (mathFilter === 'starred' && !t.isStarred) return false;
      if (catFilter !== 'all' && t.category !== catFilter) return false;
      const done = profile.solvedTaskIds.includes(t.id);
      if (statusFilter === 'done' && !done) return false;
      if (statusFilter === 'todo' && done) return false;
      return true;
    });
  }, [courseModuleIds, mathFilter, catFilter, statusFilter, profile.solvedTaskIds]);

  return (
    <div className="space-y-4">
      <div className="retro-window">
        <div className="retro-titlebar">
          <div className="flex items-center gap-2">
            <Filter size={15} />
            <span>Каталог всех задач по Python ({ALL_TASKS.length} задач — с математикой и без!)</span>
          </div>
        </div>

        <div className="p-3.5 space-y-3">
          {/* Course Filter */}
          <div className="flex flex-wrap gap-1.5 pb-2 border-b-2 border-[#808080]">
            <button
              type="button"
              onClick={() => setCourseFilter('all')}
              className={`retro-btn min-h-[38px] text-xs ${courseFilter === 'all' ? 'retro-btn-primary' : ''}`}
            >
              Все курсы ({ALL_TASKS.length})
            </button>
            {COURSES.map((c) => {
              const cnt = CURRICULUM.filter((m) => m.courseId === c.id).reduce((s, m) => s + m.tasks.length, 0);
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setCourseFilter(c.id)}
                  className={`retro-btn min-h-[38px] text-xs ${courseFilter === c.id ? 'retro-btn-primary' : ''}`}
                >
                  <RetroIcon icon={c.icon} size={14} /> {c.shortTitle} ({cnt})
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setMathFilter('all')}
              className={`retro-btn min-h-[40px] text-xs ${mathFilter === 'all' ? 'retro-btn-primary' : ''}`}
            >
              Все задачи ({ALL_TASKS.length})
            </button>
            <button
              type="button"
              onClick={() => setMathFilter('math')}
              className={`retro-btn min-h-[40px] text-xs ${mathFilter === 'math' ? 'retro-btn-primary' : ''}`}
            >
              <RetroIcon icon="abacus" size={15} /> С математикой ({ALL_TASKS.filter((t) => t.isMath).length})
            </button>
            <button
              type="button"
              onClick={() => setMathFilter('non-math')}
              className={`retro-btn min-h-[40px] text-xs ${mathFilter === 'non-math' ? 'retro-btn-primary' : ''}`}
            >
              <RetroIcon icon="palette" size={15} /> Без математики ({ALL_TASKS.filter((t) => !t.isMath).length})
            </button>
            <button
              type="button"
              onClick={() => setMathFilter('starred')}
              className={`retro-btn min-h-[40px] text-xs ${mathFilter === 'starred' ? 'retro-btn-purple' : ''}`}
            >
              ★ Со звёздочкой ({ALL_TASKS.filter((t) => t.isStarred).length})
            </button>

            <div className="w-full sm:w-auto sm:ml-auto flex gap-1.5">
              {(['all', 'todo', 'done'] as const).map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setStatusFilter(st)}
                  className={`retro-btn min-h-[40px] text-xs ${
                    statusFilter === st ? 'retro-btn-purple' : ''
                  }`}
                >
                  {st === 'all' ? 'Любой статус' : st === 'todo' ? 'Не решены' : '✔ Решены'}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5 pt-2 border-t-2 border-[#808080]">
            <button
              type="button"
              onClick={() => setCatFilter('all')}
              className={`retro-btn !py-1 !px-2.5 text-xs ${catFilter === 'all' ? 'retro-btn-success' : ''}`}
            >
              Все темы
            </button>
            {(Object.keys(CATEGORY_META) as TaskCategory[]).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCatFilter(cat)}
                className={`retro-btn !py-1 !px-2.5 text-xs ${catFilter === cat ? 'retro-btn-success' : ''}`}
              >
                <RetroIcon icon={CATEGORY_META[cat].icon} size={14} /> {CATEGORY_META[cat].label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Tasks List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {filtered.map((task) => {
          const solved = profile.solvedTaskIds.includes(task.id);
          const mod = CURRICULUM.find((m) => m.id === task.moduleId);
          const catMeta = CATEGORY_META[task.category];
          return (
            <div
              key={task.id}
              onClick={() =>
                onNavigate({ page: 'module', moduleId: task.moduleId, tab: 'tasks', itemId: task.id })
              }
              className={`retro-window p-3.5 cursor-pointer hover:bg-[#D4D0C8] flex flex-col justify-between gap-2.5 ${
                solved ? 'border-l-4 border-l-[#008000]' : ''
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div className="font-bold text-[#000080] underline text-sm">{task.title}</div>
                  {solved ? (
                    <span className="text-[#008000] text-xs font-bold flex items-center gap-1 shrink-0">
                      <CheckCircle2 size={14} /> Решено
                    </span>
                  ) : (
                    <span className="font-code text-xs font-bold text-[#800080] shrink-0">+{task.xp} XP</span>
                  )}
                </div>
                <p className="text-xs text-black mt-1 line-clamp-2">{task.description}</p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-1.5 pt-2 border-t border-[#808080]">
                <div className="flex flex-wrap gap-1.5">
                  <span className="retro-tag text-[10px]">
                    <RetroIcon icon={catMeta.icon} size={13} /> {catMeta.label}
                  </span>
                  <span className="retro-tag text-[10px] text-[#000080]">
                    {task.isMath ? 'Математика' : 'Без математики'}
                  </span>
                </div>
                <span className="text-[11px] font-bold text-[#404040]">
                  {mod?.courseId ? `${COURSE_MAP[mod.courseId].shortTitle} • ` : ''}Модуль {mod?.number} ▶
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="retro-window p-8 text-center text-sm font-bold text-[#404040]">
          По выбранным фильтрам задач нет — попробуй переключить фильтр!
        </div>
      )}
    </div>
  );
};
