import React, { useEffect, useRef, useState } from 'react';
import { CheckResult, pyodideService } from '../services/pyodideService';
import { ExamAttemptRecord, ExamTaskSubmission, ModuleExam, TkinterState, TurtleState } from '../types';
import { CodeEditor } from './CodeEditor';
import { RetroIcon } from './RetroIcon';
import { RetroModal } from './RetroModal';
import { TkinterWindowPreview } from './TkinterWindowPreview';
import { TurtleCanvasPreview } from './TurtleCanvasPreview';
import { AlertTriangle, CheckCircle2, Clock, Lock, Play, Send, ShieldCheck, XCircle } from 'lucide-react';

interface ExamViewProps {
  exam: ModuleExam;
  moduleTitle: string;
  bestAttempt?: ExamAttemptRecord;
  retakeAllowed?: boolean;
  onComplete: (attempt: ExamAttemptRecord) => void;
  onCodeRun: () => void;
}

function formatSeconds(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function calcGrade(percent: number): 2 | 3 | 4 | 5 {
  if (percent >= 88) return 5;
  if (percent >= 68) return 4;
  if (percent >= 48) return 3;
  return 2;
}

export const ExamView: React.FC<ExamViewProps> = ({
  exam,
  moduleTitle,
  bestAttempt,
  retakeAllowed = false,
  onComplete,
  onCodeRun,
}) => {
  const totalSeconds = exam.durationMinutes * 60;
  const [phase, setPhase] = useState<'intro' | 'running' | 'finished'>(
    bestAttempt && !retakeAllowed ? 'finished' : 'intro'
  );
  const [secondsLeft, setSecondsLeft] = useState<number>(totalSeconds);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [taskCodes, setTaskCodes] = useState<Record<string, string>>(() =>
    Object.fromEntries(exam.tasks.map((t) => [t.id, t.starterCode]))
  );
  const [taskStdins, setTaskStdins] = useState<Record<string, string>>(() =>
    Object.fromEntries(exam.tasks.map((t) => [t.id, t.sampleInput ?? '']))
  );
  const [taskResults, setTaskResults] = useState<Record<string, CheckResult>>({});
  const [taskRunOutputs, setTaskRunOutputs] = useState<
    Record<
      string,
      { stdout: string; durationMs: number; error?: string; turtleState?: TurtleState; tkinterState?: TkinterState }
    >
  >({});
  const [checkingId, setCheckingId] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmSubmitOpen, setConfirmSubmitOpen] = useState(false);
  const [finalAttempt, setFinalAttempt] = useState<ExamAttemptRecord | null>(bestAttempt ?? null);

  const finishedRef = useRef(false);

  // Sync when switching modules or when teacher unlocks retake
  useEffect(() => {
    if (bestAttempt && !retakeAllowed) {
      setPhase('finished');
      setFinalAttempt(bestAttempt);
    } else {
      setPhase('intro');
      setFinalAttempt(bestAttempt ?? null);
    }
    setSecondsLeft(exam.durationMinutes * 60);
    setAnswers({});
    setTaskCodes(Object.fromEntries(exam.tasks.map((t) => [t.id, t.starterCode])));
    setTaskStdins(Object.fromEntries(exam.tasks.map((t) => [t.id, t.sampleInput ?? ''])));
    setTaskResults({});
    finishedRef.current = false;
  }, [exam.id, retakeAllowed]);

  // Countdown timer
  useEffect(() => {
    if (phase !== 'running') return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(id);
          handleFinish(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [phase]);

  const handleStart = () => {
    if (bestAttempt && !retakeAllowed) return;
    finishedRef.current = false;
    setSecondsLeft(totalSeconds);
    setAnswers({});
    setTaskCodes(Object.fromEntries(exam.tasks.map((t) => [t.id, t.starterCode])));
    setTaskStdins(Object.fromEntries(exam.tasks.map((t) => [t.id, t.sampleInput ?? ''])));
    setTaskResults({});
    setFinalAttempt(null);
    setPhase('running');
  };

  const handleRunExamTask = async (taskId: string) => {
    const task = exam.tasks.find((t) => t.id === taskId);
    if (!task) return;
    setCheckingId(taskId);
    onCodeRun();
    const res = await pyodideService.runCode(taskCodes[taskId] || '', taskStdins[taskId] ?? '');
    setTaskRunOutputs((prev) => ({
      ...prev,
      [taskId]: {
        stdout: res.stdout,
        durationMs: res.durationMs,
        error: res.error ? `${res.error.title}: ${res.error.explanation}` : undefined,
        turtleState: res.turtleState,
        tkinterState: res.tkinterState,
      },
    }));
    setCheckingId(null);
  };

  const handleCheckExamTask = async (taskId: string) => {
    const task = exam.tasks.find((t) => t.id === taskId);
    if (!task) return;
    setCheckingId(taskId);
    onCodeRun();
    const res = await pyodideService.checkTask(taskCodes[taskId] || '', task);
    setTaskResults((prev) => ({ ...prev, [taskId]: res }));
    setCheckingId(null);
  };

  const handleFinish = async (timedOut = false) => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    setIsSubmitting(true);

    const updatedTaskRes: Record<string, CheckResult> = { ...taskResults };
    for (const t of exam.tasks) {
      if (!updatedTaskRes[t.id]?.passed) {
        updatedTaskRes[t.id] = await pyodideService.checkTask(taskCodes[t.id] || '', t);
      }
    }
    setTaskResults(updatedTaskRes);

    let score = 0;
    const maxScore = exam.questions.length + exam.tasks.length * 2;
    for (const q of exam.questions) {
      if (answers[q.id] === q.correctIndex) score += 1;
    }

    const taskSubmissions: Record<string, ExamTaskSubmission> = {};
    for (const t of exam.tasks) {
      const r = updatedTaskRes[t.id];
      const passed = Boolean(r?.passed);
      if (passed) score += 2;
      taskSubmissions[t.id] = {
        code: taskCodes[t.id] || '',
        passed,
        stdout: r?.stdout || '',
      };
    }

    const percent = Math.round((score / maxScore) * 100);
    const grade = calcGrade(percent);
    const spent = Math.max(1, totalSeconds - secondsLeft);

    const attempt: ExamAttemptRecord = {
      completedAt: new Date().toISOString(),
      score,
      maxScore,
      percent,
      grade,
      timeSpentSeconds: spent,
      durationSeconds: totalSeconds,
      timedOut,
      quizAnswers: { ...answers },
      taskSubmissions,
    };

    setFinalAttempt(attempt);
    setIsSubmitting(false);
    setPhase('finished');
    onComplete(attempt);
  };

  // INTRO SCREEN (first attempt OR teacher unlocked retake)
  if (phase === 'intro') {
    return (
      <div className="retro-window">
        <div className="retro-titlebar retro-titlebar-purple">
          <div className="flex items-center gap-2">
            <RetroIcon icon="clock" size={16} />
            <span>{exam.title}</span>
          </div>
          <span className="font-code text-xs">{exam.durationMinutes} МИН</span>
        </div>

        <div className="p-5 space-y-4">
          <p className="text-sm leading-relaxed">{exam.description}</p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="retro-inset p-3">
              <div className="text-xs font-bold uppercase text-dim">Отведённое время</div>
              <div className="font-code text-xl font-bold mt-1 text-accent-amber flex items-center gap-1.5">
                <RetroIcon icon="clock" size={18} /> {exam.durationMinutes} минут
              </div>
            </div>
            <div className="retro-inset p-3">
              <div className="text-xs font-bold uppercase text-dim">Состав работы</div>
              <div className="font-code text-base font-bold mt-1 text-accent-cyan">
                {exam.questions.length} тестов + {exam.tasks.length} задачи
              </div>
            </div>
            <div className="retro-inset p-3">
              <div className="text-xs font-bold uppercase text-dim">Награда</div>
              <div className="font-code text-xl font-bold mt-1 text-accent-green">
                до +{exam.xpReward} XP
              </div>
            </div>
          </div>

          <div className="retro-inset p-3 text-xs space-y-1">
            <div className="font-bold uppercase text-accent-amber flex items-center gap-1.5"><RetroIcon icon="pin" size={14} /> Правила контрольной:</div>
            <div>1. На контрольную даётся **только одна попытка**! Повторно сдать можно только с разрешения учителя.</div>
            <div>2. После старта запустится таймер обратного отсчёта. Подсказки отключены.</div>
            <div>3. После сдачи ты и учитель сможете увидеть подробный разбор всех правильных и неправильных ответов.</div>
          </div>

          {bestAttempt && retakeAllowed && (
            <div className="p-3 border border-[var(--dos-green)] text-xs font-bold text-accent-green">
              ✔ Преподаватель разрешил тебе пройти эту контрольную заново! (Предыдущая оценка: {bestAttempt.grade}, {bestAttempt.percent}%)
            </div>
          )}

          <button
            type="button"
            onClick={handleStart}
            className="retro-btn retro-btn-purple min-h-[48px] px-6 text-sm"
          >
            <Play size={16} />
            <span>
              {bestAttempt && retakeAllowed
                ? 'Пройти контрольную заново ▶'
                : 'Начать контрольную работу ▶'}
            </span>
          </button>
        </div>
      </div>
    );
  }

  // FINISHED / LOCKED REVIEW SCREEN (Persistent review of answers + code!)
  const shownAttempt = finalAttempt ?? bestAttempt;
  if (phase === 'finished' && shownAttempt) {
    const savedQuizAnswers = shownAttempt.quizAnswers || {};
    const savedTaskSubs = shownAttempt.taskSubmissions || {};

    return (
      <div className="space-y-4">
        <div className="retro-window">
          <div className="retro-titlebar retro-titlebar-teal">
            <span className="inline-flex items-center gap-2"><RetroIcon icon="grad" size={16} /> Итоги и разбор контрольной: {moduleTitle}</span>
            <span className="font-code text-xs">ОЦЕНКА: {shownAttempt.grade}</span>
          </div>
          <div className="p-5 space-y-4">
            {shownAttempt.timedOut && (
              <div className="p-3 border border-[var(--dos-red)] text-xs font-bold text-accent-red flex items-center gap-2">
                <RetroIcon icon="clock" size={15} /> Время вышло — контрольная работа была автоматически отправлена на проверку.
              </div>
            )}

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="retro-inset p-3 text-center">
                <div className="text-xs text-dim uppercase">Оценка</div>
                <div className="font-pixel text-3xl mt-1 text-accent-green">{shownAttempt.grade}</div>
              </div>
              <div className="retro-inset p-3 text-center">
                <div className="text-xs text-dim uppercase">Баллы</div>
                <div className="font-code text-2xl font-bold mt-1">
                  {shownAttempt.score}/{shownAttempt.maxScore}
                </div>
              </div>
              <div className="retro-inset p-3 text-center">
                <div className="text-xs text-dim uppercase">Результат</div>
                <div className="font-code text-2xl font-bold mt-1 text-accent-cyan">
                  {shownAttempt.percent}%
                </div>
              </div>
              <div className="retro-inset p-3 text-center">
                <div className="text-xs text-dim uppercase">Затрачено</div>
                <div className="font-code text-xl font-bold mt-1 text-accent-amber">
                  {formatSeconds(shownAttempt.timeSpentSeconds)}
                </div>
              </div>
            </div>

            {/* Lock Notice or Teacher-Unlocked Retake */}
            {retakeAllowed ? (
              <div className="p-3 border border-[var(--dos-green)] flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold text-accent-green">
                  ✔ Учитель разрешил тебе пересдать эту контрольную работу!
                </span>
                <button type="button" onClick={handleStart} className="retro-btn retro-btn-purple min-h-[40px]">
                  ▶ Начать пересдачу
                </button>
              </div>
            ) : (
              <div className="retro-inset p-3 text-xs font-bold text-dim flex items-center gap-2">
                <Lock size={14} className="shrink-0" />
                <span>
                  Контрольная работа уже сдана ({shownAttempt.completedAt.slice(0, 10)}). Повторная попытка открывается только учителем.
                </span>
              </div>
            )}

            {/* Full Review of Quiz Answers */}
            <div className="space-y-2">
              <div className="text-xs font-bold uppercase text-accent-cyan">
                Разбор тестовой части (твои ответы и правильные ответы):
              </div>
              {exam.questions.map((q, i) => {
                const chosenIdx = savedQuizAnswers[q.id];
                const answered = chosenIdx !== undefined;
                const ok = answered && chosenIdx === q.correctIndex;
                return (
                  <div key={q.id} className="retro-inset p-3 text-xs space-y-1">
                    <div className="flex items-start gap-2">
                      {ok ? (
                        <CheckCircle2 size={16} className="text-accent-green shrink-0 mt-0.5" />
                      ) : (
                        <XCircle size={16} className="text-accent-red shrink-0 mt-0.5" />
                      )}
                      <div className="space-y-1 flex-1">
                        <div className="font-bold whitespace-pre-line">
                          {i + 1}. {q.question}
                        </div>
                        <div>
                          Твой ответ:{' '}
                          <strong className={ok ? 'text-accent-green' : 'text-accent-red'}>
                            {answered ? q.options[chosenIdx] : 'Не выбран'}
                          </strong>
                        </div>
                        {!ok && (
                          <div>
                            Правильный ответ:{' '}
                            <strong className="text-accent-green">{q.options[q.correctIndex]}</strong>
                          </div>
                        )}
                        <div className="text-dim flex items-center gap-1.5"><RetroIcon icon="chat" size={13} /> {q.explanation}</div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Full Review of Coding Tasks */}
            <div className="space-y-2.5">
              <div className="text-xs font-bold uppercase text-accent-cyan">
                Разбор практических задач (твой код и эталонное решение):
              </div>
              {exam.tasks.map((t, i) => {
                const sub = savedTaskSubs[t.id];
                const ok = Boolean(sub?.passed);
                return (
                  <div key={t.id} className="retro-inset p-3 text-xs space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-bold text-sm">
                        Задача {i + 1}: {t.title}
                      </span>
                      <span className={ok ? 'text-accent-green font-bold' : 'text-accent-red font-bold'}>
                        {ok ? '✔ ЗАЧТЕНО (+2 балла)' : '✘ НЕ ЗАЧТЕНО (0 баллов)'}
                      </span>
                    </div>

                    {sub && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        <div>
                          <div className="text-[11px] font-bold text-dim mb-1">Твой отправленный код:</div>
                          <pre className="retro-dos p-2 font-code text-xs whitespace-pre-wrap m-0">
                            {sub.code || '(пусто)'}
                          </pre>
                        </div>
                        <div>
                          <div className="text-[11px] font-bold text-dim mb-1">Вывод твоей программы:</div>
                          <pre className="retro-dos p-2 font-code text-xs whitespace-pre-wrap m-0">
                            {sub.stdout || '(пусто)'}
                          </pre>
                        </div>
                      </div>
                    )}

                    {!ok && (
                      <div>
                        <div className="text-[11px] font-bold text-accent-amber mb-1">
                          Правильный вариант решения:
                        </div>
                        <pre className="retro-dos p-2 font-code text-xs whitespace-pre-wrap m-0">
                          {t.solutionCode}
                        </pre>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // RUNNING PHASE
  const isUrgent = secondsLeft <= 120;

  return (
    <div className="space-y-4">
      <div className="sticky top-[116px] z-20 retro-window p-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 font-bold text-sm">
          <Clock size={18} className={isUrgent ? 'text-accent-red retro-blink' : 'text-accent-amber'} />
          <span>Осталось времени:</span>
          <span
            className={`font-code text-lg px-2 py-0.5 border ${
              isUrgent ? 'border-[var(--dos-red)] text-accent-red' : 'border-[var(--dos-border-hi)] text-accent-amber'
            }`}
          >
            {formatSeconds(secondsLeft)}
          </span>
        </div>

        <button
          type="button"
          disabled={isSubmitting}
          onClick={() => setConfirmSubmitOpen(true)}
          className="retro-btn retro-btn-success min-h-[42px]"
        >
          <Send size={14} />
          <span>{isSubmitting ? 'Проверяем...' : 'Сдать контрольную работу'}</span>
        </button>
      </div>

      {isUrgent && (
        <div className="retro-inset p-2.5 text-xs font-bold text-accent-red flex items-center gap-2">
          <AlertTriangle size={15} /> Внимание! Осталось меньше 2 минут — проверь ответы и сдай работу!
        </div>
      )}

      {/* Part 1: Quiz Questions */}
      <div className="retro-window">
        <div className="retro-titlebar">
          <span>Часть 1. Тестовые вопросы (по 1 баллу)</span>
        </div>
        <div className="p-4 space-y-4">
          {exam.questions.map((q, idx) => (
            <div key={q.id} className="retro-inset p-3 space-y-2.5">
              <div className="font-bold text-sm whitespace-pre-line">
                {idx + 1}. {q.question}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {q.options.map((opt, optIdx) => {
                  const chosen = answers[q.id] === optIdx;
                  return (
                    <button
                      key={optIdx}
                      type="button"
                      onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))}
                      className={`retro-btn !normal-case justify-start text-left min-h-[42px] ${
                        chosen ? 'retro-btn-primary' : ''
                      }`}
                    >
                      <span className="font-code text-xs opacity-75">
                        {String.fromCharCode(65 + optIdx)})
                      </span>
                      <span className="font-code text-xs sm:text-sm">{opt}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Part 2: Practical Coding Tasks (with proper multi-line output & input() support!) */}
      <div className="retro-window">
        <div className="retro-titlebar retro-titlebar-purple">
          <span>Часть 2. Практические задачи на Python ({exam.tasks.length} задачи по 2 балла, без подсказок)</span>
        </div>
        <div className="p-4 space-y-5">
          {exam.tasks.map((task, idx) => {
            const res = taskResults[task.id];
            const runOut = taskRunOutputs[task.id];
            return (
              <div key={task.id} className="retro-inset p-3.5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="font-bold text-sm flex flex-wrap items-center gap-2">
                    <span>
                      Практическая задача {idx + 1}: {task.title}
                    </span>
                    {task.testMode === 'io' && (
                      <span className="retro-tag text-[10px] text-accent-green">
                        <RetroIcon icon="pencil" size={12} /> input() • {task.testCases?.length || 6} тестов
                      </span>
                    )}
                  </div>
                  {res && (
                    <span className={`text-xs font-bold ${res.passed ? 'text-accent-green' : 'text-accent-red'}`}>
                      {res.passed ? '✔ ТЕСТЫ ПРОЙДЕНЫ' : '✘ ПОКА НЕВЕРНО'}
                    </span>
                  )}
                </div>

                <div className="text-xs sm:text-sm whitespace-pre-line">{task.description}</div>

                {task.sampleInput !== undefined && (
                  <div>
                    <div className="text-[11px] uppercase font-bold text-accent-amber mb-1 flex items-center gap-1.5">
                      <RetroIcon icon="inbox" size={13} /> Пример входных данных (для input()):
                    </div>
                    <pre className="retro-inset p-2 font-code text-xs whitespace-pre-wrap m-0">
                      {task.sampleInput}
                    </pre>
                  </div>
                )}

                <div>
                  <div className="text-[11px] uppercase font-bold text-dim mb-1">
                    {task.sampleInput !== undefined ? '📤 Ожидаемый вывод для примера:' : 'Ожидаемый вывод:'}
                  </div>
                  <pre className="retro-dos p-2 font-code text-xs whitespace-pre-wrap m-0">
                    {task.expectedOutputExample}
                  </pre>
                </div>

                <CodeEditor
                  value={taskCodes[task.id] || ''}
                  onChange={(val) => setTaskCodes((prev) => ({ ...prev, [task.id]: val }))}
                  minHeight="160px"
                />

                {task.sampleInput !== undefined && (
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-[11px] font-bold">
                      <span className="text-accent-amber uppercase inline-flex items-center gap-1.5">
                        <RetroIcon icon="inbox" size={13} /> Свои входные данные для пробного запуска:
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setTaskStdins((prev) => ({ ...prev, [task.id]: task.sampleInput ?? '' }))
                        }
                        className="retro-btn !py-0 !px-2 text-[10px]"
                      >
                        ↺ Пример
                      </button>
                    </div>
                    <textarea
                      rows={2}
                      value={taskStdins[task.id] ?? ''}
                      onChange={(e) =>
                        setTaskStdins((prev) => ({ ...prev, [task.id]: e.target.value }))
                      }
                      className="retro-input w-full font-code text-xs resize-y"
                    />
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    disabled={checkingId === task.id}
                    onClick={() => handleRunExamTask(task.id)}
                    className="retro-btn min-h-[40px]"
                  >
                    <Play size={14} />
                    <span>Запустить</span>
                  </button>
                  <button
                    type="button"
                    disabled={checkingId === task.id}
                    onClick={() => handleCheckExamTask(task.id)}
                    className="retro-btn retro-btn-primary min-h-[40px]"
                  >
                    <Send size={14} />
                    <span>{checkingId === task.id ? 'Проверка...' : 'Проверить задачу'}</span>
                  </button>
                </div>

                {res && (
                  <div className="space-y-2">
                    {res.turtleState && <TurtleCanvasPreview initialState={res.turtleState} interactive />}
                    {res.tkinterState && <TkinterWindowPreview initialState={res.tkinterState} interactive />}
                    <div
                      className={`p-2.5 border text-xs whitespace-pre-line font-code ${
                        res.passed
                          ? 'border-[var(--dos-green)] text-accent-green'
                          : 'border-[var(--dos-red)] text-accent-red'
                      }`}
                    >
                      {res.feedback}
                    </div>
                    {(!res.turtleState && !res.tkinterState) || res.stdout ? (
                      <div>
                        <div className="text-[11px] uppercase font-bold text-dim mb-1">
                          Вывод программы ({res.durationMs} мс):
                        </div>
                        <pre className="retro-dos p-2.5 font-code text-xs whitespace-pre-wrap m-0">
                          {res.stdout || '(пусто)'}
                        </pre>
                      </div>
                    ) : null}
                  </div>
                )}

                {!res && runOut && (
                  <div className="space-y-1.5">
                    {runOut.turtleState && <TurtleCanvasPreview initialState={runOut.turtleState} interactive />}
                    {runOut.tkinterState && <TkinterWindowPreview initialState={runOut.tkinterState} interactive />}
                    <div className="text-[11px] uppercase font-bold text-dim">
                      Пробный запуск ({runOut.durationMs} мс):
                    </div>
                    {(!runOut.turtleState && !runOut.tkinterState) || runOut.stdout ? (
                      <pre className="retro-dos p-2.5 font-code text-xs whitespace-pre-wrap m-0">
                        {runOut.stdout || '(выполнено)'}
                      </pre>
                    ) : null}
                    {runOut.error && (
                      <div className="p-2 border border-[var(--dos-red)] text-xs text-accent-red">
                        🐞 {runOut.error}
                      </div>
                    )}
                  </div>
                )}

                {res?.error && (
                  <div className="p-2.5 border border-[var(--dos-red)] text-xs text-accent-red">
                    🐞 {res.error.title}: {res.error.explanation}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="flex justify-end">
        <button
          type="button"
          disabled={isSubmitting}
          onClick={() => setConfirmSubmitOpen(true)}
          className="retro-btn retro-btn-success min-h-[48px] px-6 text-sm"
        >
          <Send size={15} />
          <span>{isSubmitting ? 'Проверяем...' : '✔ Завершить и сдать контрольную'}</span>
        </button>
      </div>

      <RetroModal
        open={confirmSubmitOpen}
        title="⏱ Сдача контрольной работы"
        message="Завершить контрольную работу и отправить её на проверку?\nПосле сдачи пересдать можно только с разрешения учителя."
        confirmLabel="✔ Сдать работу"
        cancelLabel="Вернуться к заданиям"
        variant="success"
        onConfirm={() => {
          setConfirmSubmitOpen(false);
          handleFinish(false);
        }}
        onCancel={() => setConfirmSubmitOpen(false)}
      />
    </div>
  );
};
