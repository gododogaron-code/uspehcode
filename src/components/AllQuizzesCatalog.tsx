import React, { useMemo, useState } from 'react';
import { ALL_QUIZZES, COURSES, CURRICULUM } from '../data/curriculum';
import { CourseId, StudentProfile } from '../types';
import { QuizViewer } from './QuizViewer';
import { RetroIcon } from './RetroIcon';

interface AllQuizzesCatalogProps {
  profile: StudentProfile;
  onQuizAnswer: (quizId: string, isCorrect: boolean, xp: number, questionPreview: string) => void;
}

export const AllQuizzesCatalog: React.FC<AllQuizzesCatalogProps> = ({ profile, onQuizAnswer }) => {
  const [courseFilter, setCourseFilter] = useState<'all' | CourseId>(profile.courseId ?? 'all');
  const [moduleFilter, setModuleFilter] = useState<string>('all');

  const visibleModules = useMemo(() => {
    if (courseFilter === 'all') return CURRICULUM;
    return CURRICULUM.filter((m) => m.courseId === courseFilter);
  }, [courseFilter]);

  const quizzes = useMemo(() => {
    const allowedIds = new Set(visibleModules.map((m) => m.id));
    if (moduleFilter === 'all') return ALL_QUIZZES.filter((q) => allowedIds.has(q.moduleId));
    return ALL_QUIZZES.filter((q) => q.moduleId === moduleFilter);
  }, [visibleModules, moduleFilter]);

  const handleSelectCourse = (c: 'all' | CourseId) => {
    setCourseFilter(c);
    setModuleFilter('all');
  };

  return (
    <div className="space-y-4">
      <div className="retro-window">
        <div className="retro-titlebar retro-titlebar-purple">
          <span className="inline-flex items-center gap-2">
            <RetroIcon icon="pencil" size={16} /> Банк всех тестов по Python ({ALL_QUIZZES.length} вопросов)
          </span>
        </div>
        <div className="p-3 space-y-2.5">
          {/* Course Filter */}
          <div className="flex flex-wrap gap-1.5 pb-2 border-b border-[var(--dos-border)]">
            <button
              type="button"
              onClick={() => handleSelectCourse('all')}
              className={`retro-btn min-h-[38px] text-xs ${courseFilter === 'all' ? 'retro-btn-purple' : ''}`}
            >
              Все курсы ({ALL_QUIZZES.length})
            </button>
            {COURSES.map((c) => {
              const cnt = CURRICULUM.filter((m) => m.courseId === c.id).reduce(
                (s, m) => s + m.quizzes.length,
                0
              );
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => handleSelectCourse(c.id)}
                  className={`retro-btn min-h-[38px] text-xs ${
                    courseFilter === c.id ? 'retro-btn-purple' : ''
                  }`}
                >
                  <RetroIcon icon={c.icon} size={14} /> {c.shortTitle} ({cnt})
                </button>
              );
            })}
          </div>

          {/* Module Filter */}
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setModuleFilter('all')}
              className={`retro-btn min-h-[36px] text-xs ${moduleFilter === 'all' ? 'retro-btn-primary' : ''}`}
            >
              Все модули ({quizzes.length})
            </button>
            {visibleModules.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setModuleFilter(m.id)}
                className={`retro-btn min-h-[36px] text-xs ${
                  moduleFilter === m.id ? 'retro-btn-primary' : ''
                }`}
              >
                <RetroIcon icon={m.icon} size={14} /> М{m.number}: {m.title.slice(0, 18)}
              </button>
            ))}
          </div>
        </div>
      </div>

      <QuizViewer
        quizzes={quizzes}
        solvedQuizIds={profile.solvedQuizIds}
        onAnswer={onQuizAnswer}
      />
    </div>
  );
};
