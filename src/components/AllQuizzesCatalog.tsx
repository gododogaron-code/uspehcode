import React, { useMemo, useState } from 'react';
import { ALL_QUIZZES, CURRICULUM } from '../data/curriculum';
import { StudentProfile } from '../types';
import { QuizViewer } from './QuizViewer';
import { RetroIcon } from './RetroIcon';

interface AllQuizzesCatalogProps {
  profile: StudentProfile;
  onQuizAnswer: (quizId: string, isCorrect: boolean, xp: number, questionPreview: string) => void;
}

export const AllQuizzesCatalog: React.FC<AllQuizzesCatalogProps> = ({ profile, onQuizAnswer }) => {
  const [moduleFilter, setModuleFilter] = useState<string>('all');

  const quizzes = useMemo(() => {
    if (moduleFilter === 'all') return ALL_QUIZZES;
    return ALL_QUIZZES.filter((q) => q.moduleId === moduleFilter);
  }, [moduleFilter]);

  return (
    <div className="space-y-4">
      <div className="retro-window">
        <div className="retro-titlebar retro-titlebar-purple">
          <span className="inline-flex items-center gap-2"><RetroIcon icon="pencil" size={16} /> Банк всех тестов по Python ({ALL_QUIZZES.length} вопросов)</span>
        </div>
        <div className="p-3 flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setModuleFilter('all')}
            className={`retro-btn min-h-[38px] text-xs ${moduleFilter === 'all' ? 'retro-btn-primary' : ''}`}
          >
            Все модули ({ALL_QUIZZES.length})
          </button>
          {CURRICULUM.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setModuleFilter(m.id)}
              className={`retro-btn min-h-[38px] text-xs ${
                moduleFilter === m.id ? 'retro-btn-primary' : ''
              }`}
            >
              <RetroIcon icon={m.icon} size={15} /> Модуль {m.number}
            </button>
          ))}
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
