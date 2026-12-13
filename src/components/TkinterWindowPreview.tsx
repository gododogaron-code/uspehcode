import React, { useEffect, useState } from 'react';
import { pyodideService } from '../services/pyodideService';
import { TkCanvasItem, TkinterState, TkWidgetNode } from '../types';
import { RetroIcon } from './RetroIcon';

interface TkinterWindowPreviewProps {
  initialState: TkinterState;
  interactive?: boolean;
}

function parseTkFont(fontProp: unknown): React.CSSProperties {
  if (!fontProp) return {};
  if (Array.isArray(fontProp)) {
    const family = typeof fontProp[0] === 'string' ? fontProp[0] : undefined;
    const size = Number(fontProp[1]) || undefined;
    const style = typeof fontProp[2] === 'string' ? fontProp[2].toLowerCase() : '';
    return {
      fontFamily: family,
      fontSize: size ? `${Math.max(10, Math.min(36, size))}px` : undefined,
      fontWeight: style.includes('bold') ? 'bold' : undefined,
      fontStyle: style.includes('italic') ? 'italic' : undefined,
    };
  }
  if (typeof fontProp === 'string') {
    const m = fontProp.match(/(\d+)/);
    return {
      fontSize: m ? `${Math.max(10, Math.min(36, Number(m[1])))}px` : undefined,
      fontWeight: fontProp.toLowerCase().includes('bold') ? 'bold' : undefined,
    };
  }
  return {};
}

function renderCanvasSvg(node: TkWidgetNode) {
  const w = Number(node.props.width) || 320;
  const h = Number(node.props.height) || 220;
  const bg = String(node.props.bg || 'white');
  const items: TkCanvasItem[] = node.canvasItems || [];

  return (
    <svg
      width={w}
      height={h}
      viewBox={`0 0 ${w} ${h}`}
      className="border-2 border-[#808080] max-w-full h-auto block"
      style={{ backgroundColor: bg }}
    >
      {items.map((it) => {
        if (it.kind === 'rectangle' && it.coords.length >= 4) {
          const [x1, y1, x2, y2] = it.coords;
          return (
            <rect
              key={it.id}
              x={Math.min(x1, x2)}
              y={Math.min(y1, y2)}
              width={Math.abs(x2 - x1)}
              height={Math.abs(y2 - y1)}
              fill={it.fill || 'none'}
              stroke={it.outline || 'none'}
              strokeWidth={it.width || 1}
            />
          );
        }
        if (it.kind === 'oval' && it.coords.length >= 4) {
          const [x1, y1, x2, y2] = it.coords;
          return (
            <ellipse
              key={it.id}
              cx={(x1 + x2) / 2}
              cy={(y1 + y2) / 2}
              rx={Math.abs(x2 - x1) / 2}
              ry={Math.abs(y2 - y1) / 2}
              fill={it.fill || 'none'}
              stroke={it.outline || 'none'}
              strokeWidth={it.width || 1}
            />
          );
        }
        if (it.kind === 'line' && it.coords.length >= 4) {
          const pts: string[] = [];
          for (let i = 0; i + 1 < it.coords.length; i += 2) {
            pts.push(`${it.coords[i]},${it.coords[i + 1]}`);
          }
          return (
            <polyline
              key={it.id}
              points={pts.join(' ')}
              fill="none"
              stroke={it.fill || 'black'}
              strokeWidth={it.width || 2}
            />
          );
        }
        if (it.kind === 'polygon' && it.coords.length >= 6) {
          const pts: string[] = [];
          for (let i = 0; i + 1 < it.coords.length; i += 2) {
            pts.push(`${it.coords[i]},${it.coords[i + 1]}`);
          }
          return (
            <polygon
              key={it.id}
              points={pts.join(' ')}
              fill={it.fill || 'none'}
              stroke={it.outline || 'black'}
              strokeWidth={it.width || 1}
            />
          );
        }
        if (it.kind === 'text' && it.coords.length >= 2) {
          return (
            <text
              key={it.id}
              x={it.coords[0]}
              y={it.coords[1]}
              fill={it.fill || 'black'}
              textAnchor="middle"
              dominantBaseline="middle"
              fontSize="14"
              fontFamily="monospace"
              fontWeight="bold"
            >
              {it.text || ''}
            </text>
          );
        }
        return null;
      })}
    </svg>
  );
}

export const TkinterWindowPreview: React.FC<TkinterWindowPreviewProps> = ({
  initialState,
  interactive = true,
}) => {
  const [state, setState] = useState<TkinterState>(initialState);
  const [lastStdout, setLastStdout] = useState<string>('');
  const [lastError, setLastError] = useState<string>('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    setState(initialState);
    setLastStdout('');
    setLastError('');
  }, [initialState]);

  const handleButtonClick = async (id: string) => {
    if (!interactive || busy) return;
    setBusy(true);
    setLastError('');
    const res = await pyodideService.triggerTkButton(id);
    if (res.tkinterState) setState(res.tkinterState);
    if (res.stdout) setLastStdout((prev) => (prev ? `${prev}\n${res.stdout}` : res.stdout));
    if (res.error) setLastError(`${res.error.title}: ${res.error.explanation}`);
    setBusy(false);
  };

  const handleEntryChange = async (id: string, val: string) => {
    setState((prev) => ({
      ...prev,
      widgets: prev.widgets.map((w) =>
        w.id === id ? { ...w, props: { ...w.props, value: val } } : w
      ),
    }));
    if (!interactive) return;
    const next = await pyodideService.updateTkEntry(id, val);
    if (next) setState(next);
  };

  const handleCheckToggle = async (id: string) => {
    if (!interactive || busy) return;
    setBusy(true);
    const res = await pyodideService.toggleTkCheck(id);
    if (res.tkinterState) setState(res.tkinterState);
    if (res.stdout) setLastStdout((prev) => (prev ? `${prev}\n${res.stdout}` : res.stdout));
    setBusy(false);
  };

  const handleScaleChange = async (id: string, val: number) => {
    setState((prev) => ({
      ...prev,
      widgets: prev.widgets.map((w) =>
        w.id === id ? { ...w, props: { ...w.props, value: val } } : w
      ),
    }));
    if (!interactive) return;
    const next = await pyodideService.updateTkScale(id, val);
    if (next) setState(next);
  };

  const renderContainerChildren = (parentId: string | null) => {
    const children = state.widgets.filter((w) => w.parentId === parentId && w.layout);
    if (children.length === 0) return null;

    const usesGrid = children.some((c) => c.layout?.manager === 'grid');
    const usesPlace = children.every((c) => c.layout?.manager === 'place');

    if (usesPlace) {
      return (
        <div className="relative w-full h-full min-h-[160px]">
          {children.map((child) => (
            <div
              key={child.id}
              style={{
                position: 'absolute',
                left: child.layout?.x ?? 0,
                top: child.layout?.y ?? 0,
              }}
            >
              {renderWidget(child)}
            </div>
          ))}
        </div>
      );
    }

    if (usesGrid) {
      const maxCol = Math.max(
        1,
        ...children.map((c) => (c.layout?.column ?? 0) + (c.layout?.columnspan ?? 1))
      );
      return (
        <div
          className="grid gap-1.5 items-center"
          style={{ gridTemplateColumns: `repeat(${maxCol}, minmax(0, auto))` }}
        >
          {children.map((child) => (
            <div
              key={child.id}
              style={{
                gridRow: (child.layout?.row ?? 0) + 1,
                gridColumn: `${(child.layout?.column ?? 0) + 1} / span ${child.layout?.columnspan ?? 1}`,
                padding: `${child.layout?.pady ?? 2}px ${child.layout?.padx ?? 2}px`,
              }}
            >
              {renderWidget(child)}
            </div>
          ))}
        </div>
      );
    }

    // Default pack layout
    const isHorizontal = children.every(
      (c) => c.layout?.side === 'left' || c.layout?.side === 'right'
    );

    return (
      <div
        className={`flex ${isHorizontal ? 'flex-row flex-wrap items-center justify-center' : 'flex-col items-center'} gap-1.5`}
      >
        {children.map((child) => (
          <div
            key={child.id}
            style={{
              padding: `${child.layout?.pady ?? 3}px ${child.layout?.padx ?? 3}px`,
              width: child.layout?.fill === 'x' || child.layout?.fill === 'both' ? '100%' : undefined,
            }}
          >
            {renderWidget(child)}
          </div>
        ))}
      </div>
    );
  };

  const renderWidget = (node: TkWidgetNode): React.ReactNode => {
    const fontStyle = parseTkFont(node.props.font);
    const bg = node.props.bg ? String(node.props.bg) : undefined;
    const fg = node.props.fg ? String(node.props.fg) : undefined;

    if (node.kind === 'Frame') {
      return (
        <div
          className="p-2 border border-black/15 rounded-none"
          style={{ backgroundColor: bg || 'transparent' }}
        >
          {renderContainerChildren(node.id)}
        </div>
      );
    }

    if (node.kind === 'Label') {
      return (
        <div
          className="px-2 py-1 text-center whitespace-pre-wrap"
          style={{
            backgroundColor: bg || 'transparent',
            color: fg || '#111111',
            ...fontStyle,
          }}
        >
          {String(node.props.text ?? '')}
        </div>
      );
    }

    if (node.kind === 'Button') {
      return (
        <button
          type="button"
          onClick={() => handleButtonClick(node.id)}
          disabled={!interactive}
          className="px-3 py-1.5 border-2 border-t-white border-l-white border-r-[#555555] border-b-[#555555] cursor-pointer active:border-t-[#555555] active:border-l-[#555555] active:border-r-white active:border-b-white shadow-sm"
          style={{
            backgroundColor: bg || '#d4d0c8',
            color: fg || '#000000',
            minWidth: node.props.width ? `${Math.min(260, Number(node.props.width) * 9)}px` : undefined,
            ...fontStyle,
          }}
        >
          {String(node.props.text ?? 'Button')}
        </button>
      );
    }

    if (node.kind === 'Entry') {
      return (
        <input
          type="text"
          value={String(node.props.value ?? '')}
          onChange={(e) => handleEntryChange(node.id, e.target.value)}
          disabled={!interactive}
          className="px-2 py-1 border-2 border-t-[#555555] border-l-[#555555] border-r-white border-b-white bg-white text-black font-code text-sm"
          style={{
            backgroundColor: bg || '#ffffff',
            color: fg || '#000000',
            width: node.props.width ? `${Math.min(320, Number(node.props.width) * 9)}px` : '190px',
            ...fontStyle,
          }}
        />
      );
    }

    if (node.kind === 'Text') {
      return (
        <textarea
          rows={Number(node.props.height) || 4}
          value={String(node.props.value ?? '')}
          onChange={(e) => handleEntryChange(node.id, e.target.value)}
          disabled={!interactive}
          className="px-2 py-1 border-2 border-t-[#555555] border-l-[#555555] border-r-white border-b-white bg-white text-black font-code text-xs w-full"
          style={{ backgroundColor: bg || '#ffffff', color: fg || '#000000', ...fontStyle }}
        />
      );
    }

    if (node.kind === 'Checkbutton') {
      const checked = Boolean(node.props.checked);
      return (
        <label
          className="inline-flex items-center gap-2 cursor-pointer select-none px-1.5 py-0.5 text-sm"
          style={{ backgroundColor: bg || 'transparent', color: fg || '#111111', ...fontStyle }}
        >
          <input
            type="checkbox"
            checked={checked}
            onChange={() => handleCheckToggle(node.id)}
            disabled={!interactive}
            className="w-4 h-4 accent-[#000080]"
          />
          <span>{String(node.props.text ?? '')}</span>
        </label>
      );
    }

    if (node.kind === 'Scale') {
      const min = Number(node.props.from ?? 0);
      const max = Number(node.props.to ?? 100);
      const val = Number(node.props.value ?? min);
      return (
        <div className="flex items-center gap-2 text-xs text-black">
          <span>{min}</span>
          <input
            type="range"
            min={min}
            max={max}
            value={val}
            onChange={(e) => handleScaleChange(node.id, Number(e.target.value))}
            disabled={!interactive}
          />
          <span className="font-code font-bold">{val}</span>
        </div>
      );
    }

    if (node.kind === 'Listbox') {
      const items = Array.isArray(node.props.items) ? (node.props.items as string[]) : [];
      return (
        <div className="border-2 border-[#555555] bg-white text-black font-code text-xs p-1.5 min-w-[160px] min-h-[70px]">
          {items.length === 0 ? (
            <span className="opacity-50">(список пуст)</span>
          ) : (
            items.map((it, idx) => (
              <div key={idx} className="px-1 py-0.5 border-b border-black/10 last:border-0">
                {it}
              </div>
            ))
          )}
        </div>
      );
    }

    if (node.kind === 'Canvas') {
      return renderCanvasSvg(node);
    }

    return null;
  };

  return (
    <div className="retro-window">
      <div className="retro-titlebar retro-titlebar-purple">
        <div className="flex items-center gap-2 min-w-0 text-xs">
          <RetroIcon icon="computer" size={15} />
          <span className="truncate">Окно Tkinter: {state.title || 'tk'}</span>
        </div>
        <div className="flex items-center gap-1 shrink-0">
          <span className="retro-win-ctrl">_</span>
          <span className="retro-win-ctrl">□</span>
          <span className="retro-win-ctrl">×</span>
        </div>
      </div>

      <div className="p-3 flex flex-col items-center gap-3">
        {/* Simulated Desktop Tkinter Window */}
        <div
          className="border-2 border-t-white border-l-white border-r-[#404040] border-b-[#404040] shadow-md max-w-full overflow-x-auto"
          style={{
            width: `${Math.min(540, Math.max(260, state.width || 400))}px`,
            minHeight: `${Math.min(460, Math.max(160, state.height || 240))}px`,
            backgroundColor: state.bg || '#f0f0f0',
            color: '#111111',
          }}
        >
          {/* Classic Tkinter Titlebar inside preview */}
          <div className="bg-[#000080] text-white px-2 py-1 text-xs font-bold flex items-center justify-between select-none">
            <span className="truncate">{state.title || 'tk'}</span>
            <span className="font-code text-[10px] opacity-80">
              {state.width}×{state.height}
            </span>
          </div>
          <div className="p-3">{renderContainerChildren(null)}</div>
        </div>

        {/* MessageBox Popups */}
        {state.messageBoxes.length > 0 && (
          <div className="w-full space-y-1.5">
            {state.messageBoxes.map((mb, i) => (
              <div
                key={i}
                className="p-2.5 border-2 border-[var(--dos-amber)] bg-[#1f1f1f] text-xs font-code space-y-0.5"
              >
                <div className="font-bold text-accent-amber">
                  [messagebox.{mb.kind}] {mb.title || 'Сообщение'}
                </div>
                <div className="text-white">{mb.message}</div>
              </div>
            ))}
          </div>
        )}

        {lastError && (
          <div className="w-full p-2 border border-[var(--dos-red)] text-xs text-accent-red font-code">
            {lastError}
          </div>
        )}

        {lastStdout && (
          <div className="w-full retro-dos p-2 font-code text-xs whitespace-pre-wrap">
            {lastStdout}
          </div>
        )}
      </div>
    </div>
  );
};
