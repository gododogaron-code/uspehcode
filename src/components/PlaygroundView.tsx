import React, { useRef, useState } from 'react';
import { PLAYGROUND_TEMPLATES } from '../data/playgroundTemplates';
import { pyodideService, RunResult } from '../services/pyodideService';
import { CodeEditor } from './CodeEditor';
import { RetroIcon } from './RetroIcon';
import { TkinterWindowPreview } from './TkinterWindowPreview';
import { TurtleCanvasPreview } from './TurtleCanvasPreview';
import { playError, playRun } from '../services/retroSound';
import { CornerDownLeft, Play, Terminal, Trash2 } from 'lucide-react';

interface PlaygroundViewProps {
  savedCode?: string;
  onSaveCode: (key: string, code: string) => void;
  onCodeRun: () => void;
}

export const PlaygroundView: React.FC<PlaygroundViewProps> = ({
  savedCode,
  onSaveCode,
  onCodeRun,
}) => {
  const [code, setCode] = useState<string>(savedCode || PLAYGROUND_TEMPLATES[0].code);
  const [isRunning, setIsRunning] = useState(false);
  const [result, setResult] = useState<RunResult | null>(null);
  const [collectedInputs, setCollectedInputs] = useState<string[]>([]);
  const [currentInput, setCurrentInput] = useState<string>('');
  const consoleInputRef = useRef<HTMLInputElement>(null);

  const handleChange = (next: string) => {
    setCode(next);
    onSaveCode('playground', next);
  };

  const executeInteractive = async (inputs: string[]) => {
    setIsRunning(true);
    const res = await pyodideService.runInteractive(code, inputs);
    if (res.error) playError();
    setResult(res);
    setIsRunning(false);
    if (res.waitingForInput) {
      setTimeout(() => consoleInputRef.current?.focus(), 50);
    }
  };

  const handleRun = async () => {
    playRun();
    onCodeRun();
    setCollectedInputs([]);
    setCurrentInput('');
    await executeInteractive([]);
  };

  const handleSubmitConsoleInput = async (e: React.FormEvent) => {
    e.preventDefault();
    const nextInputs = [...collectedInputs, currentInput];
    setCollectedInputs(nextInputs);
    setCurrentInput('');
    await executeInteractive(nextInputs);
  };

  const handleSelectTemplate = (templateCode: string) => {
    handleChange(templateCode);
    setResult(null);
    setCollectedInputs([]);
    setCurrentInput('');
  };

  return (
    <div className="space-y-4">
      {/* Templates Strip */}
      <div className="retro-window">
        <div className="retro-titlebar retro-titlebar-teal">
          <span className="inline-flex items-center gap-2"><RetroIcon icon="flask" size={16} /> Свободный компилятор Python 3.12 (Песочница) — пиши любые программы!</span>
        </div>
        <div className="p-3">
          <div className="text-xs font-bold text-accent-cyan uppercase mb-2">
            Готовые шаблоны программ (нажми, чтобы загрузить):
          </div>
          <div className="flex flex-wrap gap-2">
            {PLAYGROUND_TEMPLATES.map((tpl) => (
              <button
                key={tpl.id}
                type="button"
                onClick={() => handleSelectTemplate(tpl.code)}
                className="retro-btn min-h-[40px] text-xs"
                title={tpl.description}
              >
                <span className="text-accent-cyan">{tpl.title}</span>
                <span className="text-[10px] text-dim">({tpl.category})</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Split Editor + Live Interactive Terminal Console */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start min-w-0">
        <div className="lg:col-span-7 min-w-0 retro-window">
          <div className="retro-titlebar">
            <span className="font-code text-xs">SANDBOX.PY — Редактор Python</span>
            <button
              type="button"
              onClick={() => {
                handleChange('# Напиши свою программу ниже!\nname = input("Как тебя зовут? ")\nprint("Привет,", name)\n');
                setResult(null);
                setCollectedInputs([]);
              }}
              className="retro-btn !py-0.5 !px-2 text-xs"
            >
              <Trash2 size={12} /> Очистить
            </button>
          </div>

          <CodeEditor value={code} onChange={handleChange} minHeight="320px" />

          <div className="p-2.5 border-t border-[var(--dos-border)] flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={isRunning}
              onClick={handleRun}
              className="retro-btn retro-btn-success min-h-[44px] px-5"
            >
              <Play size={15} />
              <span>{isRunning ? 'Запуск Python...' : 'Запустить код ▶'}</span>
            </button>
            <span className="text-xs text-dim font-bold">
              Ввод для <code className="text-accent-cyan">input()</code> работает прямо в консоли справа!
            </span>
          </div>
        </div>

        <div className="lg:col-span-5 min-w-0 space-y-3">
          {result?.turtleState && (
            <TurtleCanvasPreview initialState={result.turtleState} interactive />
          )}
          {result?.tkinterState && (
            <TkinterWindowPreview initialState={result.tkinterState} interactive />
          )}

          <div className="retro-window">
            <div className="retro-titlebar retro-titlebar-inactive">
              <div className="flex items-center gap-2 font-code text-xs">
                <Terminal size={14} />
                <span>Консоль ввода и вывода</span>
              </div>
              {result && <span className="font-code text-[11px]">{result.durationMs} мс</span>}
            </div>

            <div className="p-3 retro-dos min-h-[240px] flex flex-col justify-between gap-3">
            <div className="space-y-3">
              {result?.error && (
                <div className="p-3 border border-[var(--dos-red)] space-y-1">
                  <div className="font-bold text-accent-red text-sm flex items-center gap-1.5"><RetroIcon icon="bug" size={15} /> {result.error.title}</div>
                  <div className="text-xs">{result.error.explanation}</div>
                  <div className="text-xs text-accent-amber flex items-center gap-1.5"><RetroIcon icon="bulb" size={14} /> {result.error.hint}</div>
                  {result.error.rawError && (
                    <details className="text-[11px] opacity-80 pt-1">
                      <summary className="cursor-pointer">Показать техническую ошибку Python</summary>
                      <pre className="mt-1 font-code whitespace-pre-wrap overflow-x-auto text-accent-red">
                        {result.error.rawError}
                      </pre>
                    </details>
                  )}
                </div>
              )}

              {result ? (
                <pre className="font-code text-sm whitespace-pre-wrap m-0">
                  {result.stdout || (result.waitingForInput ? '' : '(программа завершилась без вывода)')}
                </pre>
              ) : (
                <div className="font-code text-xs opacity-80">
                  &gt; Нажми «Запустить код ▶». Если в программе есть input(), здесь сразу появится строка ввода!
                </div>
              )}

              {/* Live Interactive Terminal Input Prompt! */}
              {result?.waitingForInput && (
                <form
                  onSubmit={handleSubmitConsoleInput}
                  className="pt-2 border-t border-dashed border-[var(--dos-border-hi)] space-y-2"
                >
                  <div className="text-xs font-code font-bold text-accent-amber">
                    &gt; Программа ждёт ввод (input) — введи значение и нажми Enter:
                  </div>
                  <div className="flex gap-1.5">
                    <input
                      ref={consoleInputRef}
                      type="text"
                      value={currentInput}
                      onChange={(e) => setCurrentInput(e.target.value)}
                      placeholder="Введи текст или число..."
                      className="retro-input flex-1 min-h-[40px] font-code text-sm"
                      autoFocus
                    />
                    <button
                      type="submit"
                      disabled={isRunning}
                      className="retro-btn retro-btn-primary min-h-[40px] shrink-0"
                    >
                      <CornerDownLeft size={15} />
                      <span>Ввод</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
          </div>
        </div>
      </div>
    </div>
  );
};
