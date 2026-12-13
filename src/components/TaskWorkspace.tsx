import React, { useEffect, useState } from 'react';
import { CATEGORY_META } from '../data/curriculum';
import { CheckResult, pyodideService, RunResult } from '../services/pyodideService';
import { CodingTask } from '../types';
import { CodeEditor } from './CodeEditor';
import { RetroIcon } from './RetroIcon';
import { TkinterWindowPreview } from './TkinterWindowPreview';
import { TurtleCanvasPreview } from './TurtleCanvasPreview';
import { playError, playRun, playSuccess } from '../services/retroSound';
import { RetroModal } from './RetroModal';
import { CheckCircle2, Eye, HelpCircle, Play, RotateCcw, Send, Terminal } from 'lucide-react';

interface TaskWorkspaceProps {
  task: CodingTask;
  isSolved: boolean;
  savedCode?: string;
  onSaveCode: (key: string, code: string) => void;
  onCodeRun: () => void;
  onTaskSolved: (taskId: string, title: string, xp: number) => void;
  onNextTask?: () => void;
}

export const TaskWorkspace: React.FC<TaskWorkspaceProps> = ({
  task,
  isSolved,
  savedCode,
  onSaveCode,
  onCodeRun,
  onTaskSolved,
  onNextTask,
}) => {
  const [code, setCode] = useState<string>(typeof savedCode === 'string' ? savedCode : task.starterCode);
  const [customStdin, setCustomStdin] = useState<string>(task.sampleInput ?? '');
  const [showCustomInput, setShowCustomInput] = useState<boolean>(task.sampleInput !== undefined);
  const [isBusy, setIsBusy] = useState(false);
  const [runResult, setRunResult] = useState<RunResult | null>(null);
  const [checkResult, setCheckResult] = useState<CheckResult | null>(null);
  const [hintIndex, setHintIndex] = useState<number>(-1);
  const [showSolution, setShowSolution] = useState(false);
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);
  const [mobilePane, setMobilePane] = useState<'desc' | 'code'>('desc');

  useEffect(() => {
    setCode(typeof savedCode === 'string' ? savedCode : task.starterCode);
    setCustomStdin(task.sampleInput ?? '');
    setShowCustomInput(task.sampleInput !== undefined);
    setRunResult(null);
    setCheckResult(null);
    setHintIndex(-1);
    setShowSolution(false);
    setMobilePane('desc');
  }, [task.id]);

  const handleCodeChange = (next: string) => {
    setCode(next);
    onSaveCode(task.id, next);
  };

  const handleRun = async () => {
    playRun();
    setIsBusy(true);
    setCheckResult(null);
    onCodeRun();
    const res = await pyodideService.runCode(code, customStdin);
    if (res.error) playError();
    setRunResult(res);
    setIsBusy(false);
  };

  const handleCheck = async () => {
    playRun();
    setIsBusy(true);
    setRunResult(null);
    onCodeRun();
    const res = await pyodideService.checkTask(code, task);
    setCheckResult(res);
    setIsBusy(false);
    if (res.passed) {
      playSuccess();
      onTaskSolved(task.id, task.title, task.xp);
    } else {
      playError();
    }
  };

  const handleReset = () => {
    setConfirmResetOpen(true);
  };

  const confirmReset = () => {
    handleCodeChange(task.starterCode);
    setRunResult(null);
    setCheckResult(null);
    setConfirmResetOpen(false);
  };

  const catMeta = CATEGORY_META[task.category];
  const diffLabel =
    task.difficulty === 'easy' ? 'Лёгкая' : task.difficulty === 'medium' ? 'Средняя' : 'Сложная';

  const activeResult = checkResult ?? runResult;

  return (
    <div className="space-y-3">
      {/* Tablet / Portrait Switcher */}
      <div className="flex lg:hidden gap-2">
        <button
          type="button"
          onClick={() => setMobilePane('desc')}
          className={`retro-btn flex-1 min-h-[44px] ${mobilePane === 'desc' ? 'retro-btn-primary' : ''}`}
        >
          <RetroIcon icon="book" size={15} /> Условие задачи
        </button>
        <button
          type="button"
          onClick={() => setMobilePane('code')}
          className={`retro-btn flex-1 min-h-[44px] ${mobilePane === 'code' ? 'retro-btn-primary' : ''}`}
        >
          <RetroIcon icon="computer" size={15} /> Редактор и Консоль
        </button>
      </div>

      {/* Main Split View */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start min-w-0">
        {/* LEFT PANE */}
        <div
          className={`lg:col-span-5 min-w-0 retro-window ${
            mobilePane === 'code' ? 'hidden lg:block' : 'block'
          }`}
        >
          <div className="retro-titlebar">
            <div className="flex items-center gap-2 min-w-0">
              <RetroIcon icon="book" size={16} />
              <span className="truncate">{task.title}</span>
            </div>
            {isSolved && (
              <span className="bg-[#008000] text-white text-[11px] px-2 py-0.5 font-bold shrink-0 border border-white">
                ✔ РЕШЕНО
              </span>
            )}
          </div>

          <div className="p-4 space-y-4">
            {/* Tags */}
            <div className="flex flex-wrap items-center gap-1.5">
              {task.isStarred && (
                <span className="retro-tag border-2 border-[var(--dos-amber)] text-accent-amber">
                  ★ ОСОБАЯ ЗАДАЧА СО ЗВЁЗДОЧКОЙ
                </span>
              )}
              {task.testMode === 'io' && (
                <span className="retro-tag text-accent-green">
                  <RetroIcon icon="pencil" size={13} /> input() • {task.testCases?.length || 6} тестов
                </span>
              )}
              {task.runtime === 'turtle' && (
                <span className="retro-tag text-accent-green">
                  <RetroIcon icon="palette" size={13} /> Turtle Графика
                </span>
              )}
              {task.runtime === 'tkinter' && (
                <span className="retro-tag text-accent-pink">
                  <RetroIcon icon="computer" size={13} /> Tkinter Окно
                </span>
              )}
              <span className="retro-tag">
                <RetroIcon icon={catMeta.icon} size={13} /> {catMeta.label}
              </span>
              <span className="retro-tag"><RetroIcon icon="star" size={12} /> {diffLabel}</span>
              <span className="retro-tag text-accent-pink">+{task.xp} XP</span>
              <span className="retro-tag text-accent-cyan">
                <RetroIcon icon={task.isMath ? 'abacus' : 'palette'} size={13} />
                {task.isMath ? 'С математикой' : 'Без математики'}
              </span>
            </div>

            {/* Description */}
            <div className="retro-inset p-3 text-sm text-black whitespace-pre-line leading-relaxed">
              {task.description}
            </div>

            {/* Sample Input (for input() tasks) */}
            {task.sampleInput !== undefined && (
              <div>
                <div className="text-xs font-bold uppercase text-accent-amber mb-1 flex items-center gap-1.5">
                  <RetroIcon icon="inbox" size={14} /> Пример входных данных (для input()):
                </div>
                <pre className="retro-inset p-2.5 font-code text-xs sm:text-sm whitespace-pre-wrap m-0">
                  {task.sampleInput}
                </pre>
              </div>
            )}

            {/* Expected Output */}
            <div>
              <div className="text-xs font-bold uppercase text-[#000080] mb-1 flex items-center gap-1.5">
                {task.sampleInput !== undefined && <RetroIcon icon="computer" size={14} />}
                <span>
                  {task.runtime === 'turtle'
                    ? 'Что должно появиться на холсте Turtle:'
                    : task.runtime === 'tkinter'
                    ? 'Что должно появиться в окне Tkinter:'
                    : task.sampleInput !== undefined
                    ? 'Ожидаемый вывод для примера:'
                    : 'Ожидаемый вывод в консоли:'}
                </span>
              </div>
              <pre className="retro-dos p-3 font-code text-xs sm:text-sm text-[#00FF00] whitespace-pre-wrap m-0">
                {task.expectedOutputExample}
              </pre>
            </div>

            {/* Hints & Solution */}
            <div className="pt-2 border-t-2 border-[#808080] space-y-2.5">
              <div className="flex flex-wrap gap-2">
                {task.hints.length > 0 && (
                  <button
                    type="button"
                    onClick={() =>
                      setHintIndex((prev) => (prev + 1 < task.hints.length ? prev + 1 : prev))
                    }
                    className="retro-btn min-h-[40px] text-xs"
                  >
                    <HelpCircle size={14} className="text-[#808000]" />
                    <span>
                      {hintIndex < 0
                        ? 'Показать подсказку'
                        : hintIndex + 1 < task.hints.length
                        ? `Ещё подсказка (${hintIndex + 1}/${task.hints.length})`
                        : 'Все подсказки открыты'}
                    </span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setShowSolution((s) => !s)}
                  className="retro-btn min-h-[40px] text-xs"
                >
                  <Eye size={14} className="text-[#000080]" />
                  <span>{showSolution ? 'Скрыть решение' : 'Подсмотреть решение'}</span>
                </button>
              </div>

              {hintIndex >= 0 && (
                <div className="space-y-1.5">
                  {task.hints.slice(0, hintIndex + 1).map((h, i) => (
                    <div
                      key={i}
                      className="p-2.5 bg-[#FFFFCC] border-2 border-[#808000] text-xs text-black"
                    >
                      <strong>Подсказка {i + 1}:</strong> {h}
                    </div>
                  ))}
                </div>
              )}

              {showSolution && (
                <div className="retro-inset p-3">
                  <div className="text-[11px] text-[#000080] font-bold mb-1">
                    Пример правильного решения:
                  </div>
                  <pre className="font-code text-xs text-[#A31515] font-bold whitespace-pre-wrap m-0">
                    {task.solutionCode}
                  </pre>
                </div>
              )}

              <button
                type="button"
                onClick={() => setMobilePane('code')}
                className="retro-btn retro-btn-primary w-full min-h-[44px] lg:hidden"
              >
                Перейти к написанию кода 💻 ▶
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT PANE */}
        <div
          className={`lg:col-span-7 min-w-0 space-y-3 ${
            mobilePane === 'desc' ? 'hidden lg:block' : 'block'
          }`}
        >
          <div className="retro-window">
            <div className="retro-titlebar">
              <div className="flex items-center gap-2 font-code text-xs">
                <span className="text-[#FFFF00]">MAIN.PY</span>
                <span>— Visual Python 6.0 Editor</span>
              </div>
              <button
                type="button"
                onClick={handleReset}
                className="retro-btn !py-0.5 !px-2 text-xs"
                title="Сбросить код"
              >
                <RotateCcw size={12} /> Сброс
              </button>
            </div>

            <CodeEditor value={code} onChange={handleCodeChange} minHeight="240px" />

            {/* Interactive Custom Stdin Panel (Experiment with your own input() values!) */}
            {showCustomInput ? (
              <div className="p-2.5 border-t border-[var(--dos-border)] space-y-1">
                <div className="flex flex-wrap items-center justify-between gap-1 text-[11px] font-bold">
                  <span className="text-accent-amber uppercase inline-flex items-center gap-1.5">
                    <RetroIcon icon="inbox" size={14} /> Свои входные данные для input() (меняй и проверяй кнопкой «Запустить»):
                  </span>
                  {task.sampleInput !== undefined && (
                    <button
                      type="button"
                      onClick={() => setCustomStdin(task.sampleInput ?? '')}
                      className="retro-btn !py-0 !px-2 text-[10px]"
                    >
                      ↺ Пример из условия
                    </button>
                  )}
                </div>
                <textarea
                  rows={2}
                  value={customStdin}
                  onChange={(e) => setCustomStdin(e.target.value)}
                  placeholder="Каждое значение для input() на новой строке..."
                  className="retro-input w-full font-code text-xs resize-y"
                />
              </div>
            ) : (
              <div className="px-2.5 py-1 border-t border-[var(--dos-border)] flex justify-end">
                <button
                  type="button"
                  onClick={() => setShowCustomInput(true)}
                  className="text-[11px] font-code text-dim hover:text-accent-cyan cursor-pointer bg-transparent border-0"
                >
                  + Ввести свои данные для input()
                </button>
              </div>
            )}

            {/* Action Buttons */}
            <div className="p-2.5 bg-[#C0C0C0] border-t-2 border-[#808080] flex flex-wrap items-center gap-2">
              <button
                type="button"
                disabled={isBusy}
                onClick={handleRun}
                className="retro-btn retro-btn-primary min-h-[44px] flex-1 sm:flex-none"
              >
                <Play size={15} />
                <span>{isBusy ? 'Выполняем...' : 'Запустить'}</span>
              </button>

              <button
                type="button"
                disabled={isBusy}
                onClick={handleCheck}
                className="retro-btn retro-btn-success min-h-[44px] flex-1 sm:flex-none"
              >
                <Send size={15} />
                <span>Проверить решение</span>
              </button>

              {isSolved && onNextTask && (
                <button
                  type="button"
                  onClick={onNextTask}
                  className="retro-btn retro-btn-purple min-h-[44px] ml-auto"
                >
                  Следующая задача ▶
                </button>
              )}
            </div>
          </div>

          {/* Live Turtle Canvas / Tkinter GUI Preview */}
          {activeResult?.turtleState && (
            <TurtleCanvasPreview initialState={activeResult.turtleState} interactive />
          )}
          {activeResult?.tkinterState && (
            <TkinterWindowPreview initialState={activeResult.tkinterState} interactive />
          )}

          {/* MS-DOS Style Output Console */}
          <div className="retro-window">
            <div className="retro-titlebar retro-titlebar-inactive">
              <div className="flex items-center gap-2 text-xs font-code">
                <Terminal size={14} />
                <span>C:\WINDOWS\SYSTEM32\CMD.EXE — Консоль вывода</span>
              </div>
              {activeResult && (
                <span className="text-[11px] font-code text-[#FFFF00]">
                  {activeResult.durationMs} ms
                </span>
              )}
            </div>

            <div className="p-3 retro-dos min-h-[120px] space-y-3">
              {checkResult && (
                <div
                  className={`p-3 border-2 text-xs sm:text-sm ${
                    checkResult.passed
                      ? 'bg-[#003300] border-[#00FF00] text-[#00FF00]'
                      : 'bg-[#330000] border-[#FF5555] text-[#FF9999]'
                  }`}
                >
                  <div className="font-bold flex items-center gap-2">
                    {checkResult.passed ? (
                      <>
                        <RetroIcon icon="check" size={16} />
                        <span>ЗАДАЧА РЕШЕНА! +{task.xp} XP</span>
                        <RetroIcon icon="party" size={16} />
                      </>
                    ) : (
                      <>
                        <RetroIcon icon="cross" size={16} />
                        <span>Пока не засчитано</span>
                      </>
                    )}
                  </div>
                  <div className="mt-1 whitespace-pre-wrap font-code text-xs">{checkResult.feedback}</div>
                </div>
              )}

              {activeResult?.error && (
                <div className="p-3 bg-[#330000] border-2 border-[#FF5555] space-y-1.5">
                  <div className="font-bold text-[#FFFF00] text-sm flex items-center gap-1.5">
                    <RetroIcon icon="bug" size={15} /> {activeResult.error.title}
                  </div>
                  <div className="text-xs sm:text-sm text-[#FFCCCC]">
                    {activeResult.error.explanation}
                  </div>
                  <div className="text-xs text-[#00FFFF] flex items-center gap-1.5">
                    <RetroIcon icon="bulb" size={14} /> <span><strong>Как исправить:</strong> {activeResult.error.hint}</span>
                  </div>
                  <details className="text-[11px] text-[#AAAAAA] pt-1">
                    <summary className="cursor-pointer">Показать техническую ошибку Python</summary>
                    <pre className="mt-1 font-code whitespace-pre-wrap overflow-x-auto text-[#FF7777]">
                      {activeResult.error.rawError}
                    </pre>
                  </details>
                </div>
              )}

              {activeResult ? (
                <div>
                  <div className="text-[11px] font-code text-[#FFFF00] mb-1">
                    C:\PYKIDS&gt; python main.py
                  </div>
                  <pre className="font-code text-sm text-[#00FF00] whitespace-pre-wrap m-0">
                    {activeResult.stdout || '(программа ничего не напечатала)'}
                  </pre>
                </div>
              ) : (
                <div className="font-code text-xs text-[#00FF00]">
                  C:\PYKIDS&gt; Нажми «Запустить» или «Проверить решение»_
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <RetroModal
        open={confirmResetOpen}
        title="↺ Сброс кода"
        message="Вернуть код этой задачи к начальному шаблону? Твои текущие изменения сотрутся."
        confirmLabel="Да, сбросить"
        cancelLabel="Отмена"
        variant="danger"
        onConfirm={confirmReset}
        onCancel={() => setConfirmResetOpen(false)}
      />
    </div>
  );
};
