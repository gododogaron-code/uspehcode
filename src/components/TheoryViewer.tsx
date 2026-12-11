import React, { useState } from 'react';
import { pyodideService, RunResult } from '../services/pyodideService';
import { TheorySection } from '../types';
import { RetroIcon } from './RetroIcon';
import { TkinterWindowPreview } from './TkinterWindowPreview';
import { TurtleCanvasPreview } from './TurtleCanvasPreview';
import { CheckCircle2, Lightbulb, Play } from 'lucide-react';

interface TheoryViewerProps {
  sections: TheorySection[];
  completedIds: string[];
  onMarkRead: (id: string, title: string) => void;
  onCodeRun: () => void;
  onGoToQuizzes: () => void;
}

function renderInlineCode(text: string): React.ReactNode {
  const parts = text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code
          key={idx}
          className="font-code bg-[#FFFFCC] text-[#000080] font-bold px-1.5 py-0.5 border border-[#808080] text-[13px]"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={idx} className="text-[#800000] font-bold">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <span key={idx}>{part}</span>;
  });
}

export const TheoryViewer: React.FC<TheoryViewerProps> = ({
  sections,
  completedIds,
  onMarkRead,
  onCodeRun,
  onGoToQuizzes,
}) => {
  const [runningId, setRunningId] = useState<string | null>(null);
  const [outputs, setOutputs] = useState<Record<string, RunResult>>({});

  const handleRunExample = async (sec: TheorySection) => {
    setRunningId(sec.id);
    onCodeRun();
    const res = await pyodideService.runCode(sec.example.code);
    setOutputs((prev) => ({ ...prev, [sec.id]: res }));
    setRunningId(null);
    onMarkRead(sec.id, sec.title);
  };

  return (
    <div className="space-y-4">
      {sections.map((sec, idx) => {
        const isRead = completedIds.includes(sec.id);
        const runRes = outputs[sec.id];

        return (
          <div key={sec.id} className="retro-window">
            <div className="retro-titlebar">
              <div className="flex items-center gap-2 min-w-0">
                <span className="font-code text-[#FFFF00]">§{idx + 1}</span>
                <span className="text-white truncate">{sec.title}</span>
              </div>
              {isRead ? (
                <span className="bg-[#008000] text-white px-2 py-0.5 text-xs font-bold flex items-center gap-1 shrink-0 border border-white">
                  <CheckCircle2 size={13} /> Изучено
                </span>
              ) : (
                <button
                  type="button"
                  onClick={() => onMarkRead(sec.id, sec.title)}
                  className="retro-btn retro-btn-success !py-0.5 !px-2 text-xs shrink-0"
                >
                  ✔ Прочитано (+15 XP)
                </button>
              )}
            </div>

            <div className="p-4 space-y-4">
              <div className="text-xs font-bold text-[#000080] uppercase tracking-wide border-b border-[#808080] pb-1">
                {sec.summary}
              </div>

              <div className="space-y-2.5 text-sm text-black leading-relaxed bg-white p-3 retro-inset">
                {sec.content.map((p, i) => (
                  <p key={i}>{renderInlineCode(p)}</p>
                ))}
              </div>

              {/* Cheat Sheet Table */}
              {sec.cheatSheet && sec.cheatSheet.length > 0 && (
                <div className="retro-inset p-3 bg-[#FFFFEE]">
                  <div className="text-xs font-bold text-[#800000] mb-2 uppercase flex items-center gap-1.5">
                    <RetroIcon icon="pin" size={14} /> Шпаргалка программиста:
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-xs sm:text-sm">
                      <tbody>
                        {sec.cheatSheet.map((row, i) => (
                          <tr key={i} className="border-b border-[#C0C0C0] last:border-0">
                            <td className="py-1.5 pr-3 font-code text-[#0000FF] whitespace-nowrap font-bold">
                              {row.code}
                            </td>
                            <td className="py-1.5 text-black">{row.meaning}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Live Runnable Example */}
              <div className="border-2 border-[#808080] bg-white">
                <div className="bg-[#D4D0C8] px-3 py-2 flex flex-wrap items-center justify-between gap-2 border-b-2 border-[#808080]">
                  <span className="text-xs font-bold text-[#000080] inline-flex items-center gap-1.5">
                    <RetroIcon icon="bolt" size={14} /> Пример кода: {sec.example.title}
                  </span>
                  <button
                    type="button"
                    disabled={runningId === sec.id}
                    onClick={() => handleRunExample(sec)}
                    className="retro-btn retro-btn-primary min-h-[36px] text-xs"
                  >
                    <Play size={13} />
                    <span>{runningId === sec.id ? 'Запуск...' : 'Запустить пример'}</span>
                  </button>
                </div>
                <pre className="p-3 font-code text-xs sm:text-sm text-[#000080] font-bold bg-white overflow-x-auto m-0">
                  {sec.example.code}
                </pre>
                {sec.example.explanation && (
                  <div className="px-3 py-2 bg-[#EFEFEF] border-t border-[#808080] text-xs text-[#404040] flex items-center gap-1.5">
                    <RetroIcon icon="chat" size={14} /> {sec.example.explanation}
                  </div>
                )}
                {runRes && (
                  <div className="space-y-2 p-2.5 bg-black/20">
                    {runRes.turtleState && (
                      <TurtleCanvasPreview initialState={runRes.turtleState} interactive />
                    )}
                    {runRes.tkinterState && (
                      <TkinterWindowPreview initialState={runRes.tkinterState} interactive />
                    )}
                    {(!runRes.turtleState && !runRes.tkinterState) || runRes.stdout || runRes.error ? (
                      <div className="p-3 retro-dos">
                        <div className="text-[11px] font-code text-[#FFFF00] mb-1">
                          C:\USPEHCODE&gt; python example.py ({runRes.durationMs} ms)
                        </div>
                        <pre className="font-code text-xs sm:text-sm text-[#00FF00] whitespace-pre-wrap m-0">
                          {runRes.error
                            ? `${runRes.error.title}: ${runRes.error.explanation}`
                            : runRes.stdout || '(выполнено успешно)'}
                        </pre>
                      </div>
                    ) : null}
                  </div>
                )}
              </div>

              {/* Kid-friendly Tip */}
              {sec.tip && (
                <div className="p-3 bg-[#FFFFCC] border-2 border-[#808000] text-xs sm:text-sm text-black flex items-start gap-2">
                  <Lightbulb size={16} className="text-[#808000] shrink-0 mt-0.5" />
                  <span>
                    <strong>Запомни:</strong> {sec.tip}
                  </span>
                </div>
              )}
            </div>
          </div>
        );
      })}

      {/* Next Step Banner */}
      <div className="retro-window p-4 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="text-sm font-bold text-black">
          Отличная работа! Готов проверить знания в тестах этого модуля?
        </div>
        <button
          type="button"
          onClick={onGoToQuizzes}
          className="retro-btn retro-btn-primary min-h-[44px] w-full sm:w-auto"
        >
          Перейти к тестам модуля ▶
        </button>
      </div>
    </div>
  );
};
