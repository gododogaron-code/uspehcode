import React, { useEffect, useState } from 'react';
import { COURSE_MAP } from '../data/curriculum';
import { AppRoute, ExamAttemptRecord, LearningModule, StudentProfile } from '../types';
import { ExamView } from './ExamView';
import { QuizViewer } from './QuizViewer';
import { RetroIcon } from './RetroIcon';
import { TaskWorkspace } from './TaskWorkspace';
import { TheoryViewer } from './TheoryViewer';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';

interface ModuleViewProps {
  module: LearningModule;
  initialTab?: 'theory' | 'quizzes' | 'tasks' | 'exam';
  initialItemId?: string;
  profile: StudentProfile;
  onNavigate: (route: AppRoute) => void;
  onMarkTheoryRead: (id: string, title: string) => void;
  onQuizAnswer: (quizId: string, isCorrect: boolean, xp: number, questionPreview: string) => void;
  onSaveCode: (key: string, code: string) => void;
  onCodeRun: () => void;
  onTaskSolved: (taskId: string, title: string, xp: number) => void;
  onExamCompleted: (examId: string, moduleTitle: string, attempt: ExamAttemptRecord, xpReward: number) => void;
}

export const ModuleView: React.FC<ModuleViewProps> = ({
  module,
  initialTab = 'theory',
  initialItemId,
  profile,
  onNavigate,
  onMarkTheoryRead,
  onQuizAnswer,
  onSaveCode,
  onCodeRun,
  onTaskSolved,
  onExamCompleted,
}) => {
  const [tab, setTab] = useState<'theory' | 'quizzes' | 'tasks' | 'exam'>(initialTab);
  const [activeTaskId, setActiveTaskId] = useState<string>(
    initialItemId && module.tasks.some((t) => t.id === initialItemId)
      ? initialItemId
      : module.tasks[0]?.id
  );

  useEffect(() => {
    setTab(initialTab);
  }, [initialTab, module.id]);

  useEffect(() => {
    if (initialItemId && module.tasks.some((t) => t.id === initialItemId)) {
      setActiveTaskId(initialItemId);
    } else if (!module.tasks.some((t) => t.id === activeTaskId)) {
      setActiveTaskId(module.tasks[0]?.id);
    }
  }, [module.id, initialItemId]);

  const activeTaskIndex = Math.max(
    0,
    module.tasks.findIndex((t) => t.id === activeTaskId)
  );
  const activeTask = module.tasks[activeTaskIndex];

  const tDone = module.theory.filter((t) => profile.completedTheoryIds.includes(t.id)).length;
  const qDone = module.quizzes.filter((q) => profile.solvedQuizIds.includes(q.id)).length;
  const kDone = module.tasks.filter((k) => profile.solvedTaskIds.includes(k.id)).length;
  const bestExam = profile.examResults?.[module.exam.id];

  return (
    <div className="space-y-4">
      {/* Module Header Window */}
      <div className="retro-window">
        <div className="retro-titlebar">
          <div className="flex items-center gap-2 min-w-0">
            <RetroIcon icon={module.icon} size={18} />
            <span className="truncate">
              [{module.courseId ? COURSE_MAP[module.courseId].shortTitle : 'Python'}] Модуль {module.number}: {module.title}
            </span>
          </div>
          <button
            type="button"
            onClick={() => onNavigate({ page: 'home' })}
            className="retro-btn !py-0.5 !px-2 text-xs shrink-0"
          >
            <ArrowLeft size={12} /> Все модули
          </button>
        </div>

        <div className="px-3 pt-3 pb-2 flex flex-wrap items-end justify-between gap-2 border-b border-[var(--dos-border)]">
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setTab('theory')}
              className={`retro-tab min-h-[40px] inline-flex items-center gap-1.5 ${tab === 'theory' ? 'retro-tab-active' : ''}`}
            >
              <RetroIcon icon="book" size={14} /> Теория ({tDone}/{module.theory.length})
            </button>
            <button
              type="button"
              onClick={() => setTab('quizzes')}
              className={`retro-tab min-h-[40px] inline-flex items-center gap-1.5 ${tab === 'quizzes' ? 'retro-tab-active' : ''}`}
            >
              <RetroIcon icon="pencil" size={14} /> Тесты ({qDone}/{module.quizzes.length})
            </button>
            <button
              type="button"
              onClick={() => setTab('tasks')}
              className={`retro-tab min-h-[40px] inline-flex items-center gap-1.5 ${tab === 'tasks' ? 'retro-tab-active' : ''}`}
            >
              <RetroIcon icon="computer" size={14} /> Задачи ({kDone}/{module.tasks.length})
            </button>
            <button
              type="button"
              onClick={() => setTab('exam')}
              className={`retro-tab min-h-[40px] inline-flex items-center gap-1.5 ${tab === 'exam' ? 'retro-tab-active' : ''}`}
            >
              <RetroIcon icon="clock" size={14} /> Контрольная {bestExam ? `(Оц. ${bestExam.grade})` : `(${module.exam.durationMinutes}м)`}
            </button>
          </div>
        </div>
      </div>

      {/* Tab Content */}
      {tab === 'theory' && (
        <TheoryViewer
          sections={module.theory}
          completedIds={profile.completedTheoryIds}
          onMarkRead={onMarkTheoryRead}
          onCodeRun={onCodeRun}
          onGoToQuizzes={() => setTab('quizzes')}
        />
      )}

      {tab === 'quizzes' && (
        <QuizViewer
          quizzes={module.quizzes}
          solvedQuizIds={profile.solvedQuizIds}
          onAnswer={onQuizAnswer}
          onGoToTasks={() => setTab('tasks')}
        />
      )}

      {tab === 'tasks' && activeTask && (
        <div className="space-y-3 min-w-0">
          <div className="retro-window p-2 flex items-center gap-2 overflow-x-auto max-w-full">
            {module.tasks.map((t, idx) => {
              const solved = profile.solvedTaskIds.includes(t.id);
              const isCurrent = t.id === activeTask.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setActiveTaskId(t.id)}
                  className={`retro-btn min-h-[40px] shrink-0 text-xs ${
                    isCurrent ? 'retro-btn-primary' : solved ? 'retro-btn-success' : ''
                  }`}
                >
                  {solved && <CheckCircle2 size={14} />}
                  <span>
                    #{idx + 1}. {t.title}
                  </span>
                </button>
              );
            })}
          </div>

          <TaskWorkspace
            task={activeTask}
            isSolved={profile.solvedTaskIds.includes(activeTask.id)}
            savedCode={profile.savedCode[activeTask.id]}
            onSaveCode={onSaveCode}
            onCodeRun={onCodeRun}
            onTaskSolved={onTaskSolved}
            onNextTask={
              activeTaskIndex + 1 < module.tasks.length
                ? () => setActiveTaskId(module.tasks[activeTaskIndex + 1].id)
                : undefined
            }
          />
        </div>
      )}

      {tab === 'exam' && (
        <ExamView
          exam={module.exam}
          moduleTitle={`Модуль ${module.number}: ${module.title}`}
          bestAttempt={bestExam}
          retakeAllowed={Boolean(profile.examRetakeAllowed?.[module.exam.id])}
          onCodeRun={onCodeRun}
          onComplete={(attempt) =>
            onExamCompleted(module.exam.id, `Модуль ${module.number}: ${module.title}`, attempt, module.exam.xpReward)
          }
        />
      )}
    </div>
  );
};
