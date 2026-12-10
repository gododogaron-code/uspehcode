import React, { useState } from 'react';
import { CATEGORY_META } from '../data/curriculum';
import { QuizQuestion } from '../types';
import { RetroIcon } from './RetroIcon';
import { playError, playSuccess } from '../services/retroSound';
import { CheckCircle2, RotateCcw, XCircle } from 'lucide-react';

interface QuizViewerProps {
  quizzes: QuizQuestion[];
  solvedQuizIds: string[];
  onAnswer: (quizId: string, isCorrect: boolean, xp: number, questionPreview: string) => void;
  onGoToTasks?: () => void;
}

export const QuizViewer: React.FC<QuizViewerProps> = ({
  quizzes,
  solvedQuizIds,
  onAnswer,
  onGoToTasks,
}) => {
  const [selectedMap, setSelectedMap] = useState<Record<string, number>>({});

  const handleChoose = (q: QuizQuestion, optIndex: number) => {
    if (selectedMap[q.id] !== undefined) return;
    const ok = optIndex === q.correctIndex;
    if (ok) playSuccess();
    else playError();
    setSelectedMap((prev) => ({ ...prev, [q.id]: optIndex }));
    onAnswer(q.id, ok, q.xp, q.question);
  };

  const handleRetry = (qId: string) => {
    setSelectedMap((prev) => {
      const next = { ...prev };
      delete next[qId];
      return next;
    });
  };

  const solvedCount = quizzes.filter((q) => solvedQuizIds.includes(q.id)).length;

  return (
    <div className="space-y-4">
      <div className="retro-window p-3 flex flex-wrap items-center justify-between gap-2">
        <div className="text-sm font-bold text-black inline-flex items-center gap-1.5">
          <RetroIcon icon="pencil" size={16} /> Пройдено вопросов:{' '}
          <span className="text-[#008000] font-code">
            {solvedCount} / {quizzes.length}
          </span>
        </div>
        <div className="text-xs text-[#404040] font-bold">
          За каждый правильный ответ ты получаешь <span className="text-[#800080]">+15 XP</span>!
        </div>
      </div>

      {quizzes.map((q, idx) => {
        const chosen = selectedMap[q.id];
        const answered = chosen !== undefined;
        const isCorrect = answered && chosen === q.correctIndex;
        const alreadySolved = solvedQuizIds.includes(q.id);
        const catMeta = CATEGORY_META[q.category];

        return (
          <div key={q.id} className="retro-window">
            <div className="retro-titlebar retro-titlebar-inactive">
              <div className="flex items-center gap-2 min-w-0">
                <span className="font-code text-[#FFFF00]">Вопрос #{idx + 1}</span>
                <span className="retro-tag text-[10px]">
                  <RetroIcon icon={catMeta.icon} size={13} /> {catMeta.label}
                </span>
              </div>
              {alreadySolved && (
                <span className="bg-[#008000] text-white px-2 py-0.5 text-xs font-bold flex items-center gap-1 shrink-0 border border-white">
                  <CheckCircle2 size={13} /> Решено
                </span>
              )}
            </div>

            <div className="p-4 space-y-3">
              <div className="text-sm sm:text-base font-bold text-black">{q.question}</div>

              {q.codeSnippet && (
                <pre className="retro-inset p-3 font-code text-xs sm:text-sm text-[#000080] font-bold overflow-x-auto m-0">
                  {q.codeSnippet}
                </pre>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {q.options.map((opt, optIdx) => {
                  let btnClass = 'retro-btn !normal-case justify-start text-left min-h-[46px] !px-3 !py-2.5';
                  if (answered) {
                    if (optIdx === q.correctIndex) {
                      btnClass += ' retro-btn-success';
                    } else if (optIdx === chosen) {
                      btnClass += ' retro-btn-danger';
                    }
                  }
                  return (
                    <button
                      key={optIdx}
                      type="button"
                      disabled={answered}
                      onClick={() => handleChoose(q, optIdx)}
                      className={btnClass}
                    >
                      <span className="font-code text-xs opacity-75 mr-1">
                        {String.fromCharCode(65 + optIdx)})
                      </span>
                      <span className="font-code text-xs sm:text-sm break-words">{opt}</span>
                    </button>
                  );
                })}
              </div>

              {answered && (
                <div
                  className={`p-3 border-2 text-xs sm:text-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 ${
                    isCorrect
                      ? 'bg-[#D8F5D8] border-[#008000] text-[#004400]'
                      : 'bg-[#FFE0E0] border-[#AA0000] text-[#660000]'
                  }`}
                >
                  <div className="flex items-start gap-2">
                    {isCorrect ? (
                      <CheckCircle2 size={18} className="text-[#008000] shrink-0 mt-0.5" />
                    ) : (
                      <XCircle size={18} className="text-[#AA0000] shrink-0 mt-0.5" />
                    )}
                    <div>
                      <div className="font-bold">
                        {isCorrect ? 'Верно! Молодец!' : 'Не совсем так — посмотри объяснение:'}
                      </div>
                      <div className="mt-0.5">{q.explanation}</div>
                    </div>
                  </div>
                  {!isCorrect && (
                    <button
                      type="button"
                      onClick={() => handleRetry(q.id)}
                      className="retro-btn shrink-0 min-h-[38px] text-xs"
                    >
                      <RotateCcw size={13} /> Попробовать ещё
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        );
      })}

      {onGoToTasks && (
        <div className="retro-window p-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="text-sm font-bold text-black">
            Теперь самое интересное — напиши настоящие программы на Python!
          </div>
          <button
            type="button"
            onClick={onGoToTasks}
            className="retro-btn retro-btn-success min-h-[44px] w-full sm:w-auto"
          >
            Перейти к задачам модуля <RetroIcon icon="computer" size={16} />
          </button>
        </div>
      )}
    </div>
  );
};
