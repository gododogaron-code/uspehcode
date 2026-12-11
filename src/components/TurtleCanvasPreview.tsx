import React, { useEffect, useRef, useState } from 'react';
import { pyodideService } from '../services/pyodideService';
import { TurtleActor, TurtleState } from '../types';
import { RetroIcon } from './RetroIcon';

interface TurtleCanvasPreviewProps {
  initialState: TurtleState;
  interactive?: boolean;
}

function drawShape(
  ctx: CanvasRenderingContext2D,
  shape: string,
  cx: number,
  cy: number,
  headingDeg: number,
  fillColor: string,
  penColor: string,
  sizeX: number,
  sizeY: number
) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate((-headingDeg * Math.PI) / 180);
  ctx.scale(sizeX || 1, sizeY || 1);
  ctx.fillStyle = fillColor || penColor || '#00ff88';
  ctx.strokeStyle = penColor || '#000000';
  ctx.lineWidth = 1.5;

  if (shape === 'square') {
    ctx.fillRect(-10, -10, 20, 20);
    ctx.strokeRect(-10, -10, 20, 20);
  } else if (shape === 'circle') {
    ctx.beginPath();
    ctx.arc(0, 0, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (shape === 'triangle') {
    ctx.beginPath();
    ctx.moveTo(12, 0);
    ctx.lineTo(-9, 9);
    ctx.lineTo(-9, -9);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else if (shape === 'turtle') {
    // Cute retro turtle silhouette facing +X
    // Legs
    ctx.beginPath();
    ctx.arc(5, -7, 3, 0, Math.PI * 2);
    ctx.arc(5, 7, 3, 0, Math.PI * 2);
    ctx.arc(-5, -7, 3, 0, Math.PI * 2);
    ctx.arc(-5, 7, 3, 0, Math.PI * 2);
    ctx.fill();
    // Head
    ctx.beginPath();
    ctx.arc(10, 0, 4, 0, Math.PI * 2);
    ctx.fill();
    // Shell
    ctx.beginPath();
    ctx.ellipse(0, 0, 8, 6.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else {
    // classic / arrow
    ctx.beginPath();
    ctx.moveTo(11, 0);
    ctx.lineTo(-8, 6);
    ctx.lineTo(-4, 0);
    ctx.lineTo(-8, -6);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }
  ctx.restore();
}

export const TurtleCanvasPreview: React.FC<TurtleCanvasPreviewProps> = ({
  initialState,
  interactive = true,
}) => {
  const [state, setState] = useState<TurtleState>(initialState);
  const [showGrid, setShowGrid] = useState(false);
  const [keyBusy, setKeyBusy] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    setState(initialState);
  }, [initialState]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = state.width || 520;
    const h = state.height || 400;
    const ox = w / 2;
    const oy = h / 2;

    // Background
    ctx.fillStyle = state.bgColor || 'white';
    ctx.fillRect(0, 0, w, h);

    // Optional coordinate grid (helps kids understand X, Y!)
    if (showGrid) {
      ctx.save();
      ctx.strokeStyle = 'rgba(128, 128, 128, 0.35)';
      ctx.lineWidth = 1;
      for (let gx = -Math.floor(ox / 50) * 50; gx <= ox; gx += 50) {
        ctx.beginPath();
        ctx.moveTo(ox + gx, 0);
        ctx.lineTo(ox + gx, h);
        ctx.stroke();
      }
      for (let gy = -Math.floor(oy / 50) * 50; gy <= oy; gy += 50) {
        ctx.beginPath();
        ctx.moveTo(0, oy - gy);
        ctx.lineTo(w, oy - gy);
        ctx.stroke();
      }
      // Axes
      ctx.strokeStyle = 'rgba(255, 85, 85, 0.7)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(0, oy);
      ctx.lineTo(w, oy);
      ctx.moveTo(ox, 0);
      ctx.lineTo(ox, h);
      ctx.stroke();

      ctx.fillStyle = 'rgba(255, 190, 60, 0.9)';
      ctx.font = 'bold 10px monospace';
      ctx.fillText('(0,0)', ox + 4, oy - 4);
      ctx.fillText('+X', w - 20, oy - 5);
      ctx.fillText('+Y', ox + 5, 14);
      ctx.restore();
    }

    // Filled polygons
    for (const poly of state.polygons) {
      if (poly.points.length < 3) continue;
      ctx.save();
      ctx.fillStyle = poly.fillColor || 'black';
      ctx.beginPath();
      ctx.moveTo(ox + poly.points[0][0], oy - poly.points[0][1]);
      for (let i = 1; i < poly.points.length; i++) {
        ctx.lineTo(ox + poly.points[i][0], oy - poly.points[i][1]);
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    // Segments
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    for (const seg of state.segments) {
      ctx.strokeStyle = seg.color || 'black';
      ctx.lineWidth = Math.max(1, seg.width || 2);
      ctx.beginPath();
      ctx.moveTo(ox + seg.x1, oy - seg.y1);
      ctx.lineTo(ox + seg.x2, oy - seg.y2);
      ctx.stroke();
    }

    // Dots
    for (const dot of state.dots) {
      ctx.fillStyle = dot.color || 'black';
      ctx.beginPath();
      ctx.arc(ox + dot.x, oy - dot.y, Math.max(2, dot.size / 2), 0, Math.PI * 2);
      ctx.fill();
    }

    // Stamps
    for (const st of state.stamps) {
      drawShape(ctx, st.shape, ox + st.x, oy - st.y, st.heading, st.color, st.color, st.sizeX, st.sizeY);
    }

    // Texts
    for (const txt of state.texts) {
      ctx.save();
      ctx.fillStyle = txt.color || 'black';
      ctx.font = `bold ${Math.max(10, Math.min(48, txt.fontSize || 16))}px monospace`;
      ctx.textAlign = (txt.align === 'center' || txt.align === 'right' ? txt.align : 'left') as CanvasTextAlign;
      ctx.fillText(txt.text, ox + txt.x, oy - txt.y);
      ctx.restore();
    }

    // Visible Turtles
    for (const actor of state.turtles as TurtleActor[]) {
      if (!actor.visible) continue;
      drawShape(
        ctx,
        actor.shape,
        ox + actor.x,
        oy - actor.y,
        actor.heading,
        actor.fillColor,
        actor.penColor,
        actor.sizeX,
        actor.sizeY
      );
    }
  }, [state, showGrid]);

  const sendKey = async (key: string) => {
    if (!interactive || keyBusy) return;
    setKeyBusy(true);
    const res = await pyodideService.triggerTurtleKey(key);
    if (res.turtleState) {
      setState(res.turtleState);
    }
    setKeyBusy(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (!interactive || state.keyBindings.length === 0) return;
    const keyMap: Record<string, string> = {
      ArrowUp: 'Up',
      ArrowDown: 'Down',
      ArrowLeft: 'Left',
      ArrowRight: 'Right',
      ' ': 'space',
    };
    const mapped = keyMap[e.key] || e.key;
    if (
      state.keyBindings.includes(mapped) ||
      state.keyBindings.includes(mapped.toLowerCase()) ||
      state.keyBindings.includes(e.key)
    ) {
      e.preventDefault();
      sendKey(mapped);
    }
  };

  const hasControls = interactive && state.keyBindings.length > 0;

  return (
    <div
      className="retro-window outline-none"
      tabIndex={hasControls ? 0 : -1}
      onKeyDown={handleKeyDown}
    >
      <div className="retro-titlebar retro-titlebar-teal">
        <div className="flex items-center gap-2 min-w-0 text-xs">
          <RetroIcon icon="palette" size={15} />
          <span className="truncate">{state.title || 'Python Turtle Graphics'}</span>
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => setShowGrid((g) => !g)}
            className="retro-btn !py-0 !px-2 text-[10px]"
            title="Показать/скрыть координатную сетку (X, Y)"
          >
            {showGrid ? 'СЕТКА: ВКЛ' : 'СЕТКА X/Y'}
          </button>
        </div>
      </div>

      <div className="p-2.5 flex flex-col items-center gap-2.5">
        <div className="w-full overflow-x-auto flex justify-center">
          <canvas
            ref={canvasRef}
            width={state.width || 520}
            height={state.height || 400}
            className="border-2 border-[var(--dos-border-hi)] max-w-full h-auto block"
            style={{ backgroundColor: state.bgColor || 'white' }}
          />
        </div>

        {/* Interactive Controls for Games (Keyboard + Tablet/Phone Touch D-Pad!) */}
        {hasControls && (
          <div className="w-full retro-inset p-2.5 flex flex-col sm:flex-row items-center justify-between gap-2">
            <div className="text-[11px] font-code text-accent-cyan">
              Кликни на окно и управляй стрелками (или жми кнопки справа). Клавиши:{' '}
              <strong>{state.keyBindings.join(', ')}</strong>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              {state.keyBindings.includes('Left') && (
                <button
                  type="button"
                  onClick={() => sendKey('Left')}
                  className="retro-btn min-w-[42px] min-h-[42px] text-sm"
                  title="Влево (Left)"
                >
                  ◀
                </button>
              )}
              <div className="flex flex-col gap-1">
                {state.keyBindings.includes('Up') && (
                  <button
                    type="button"
                    onClick={() => sendKey('Up')}
                    className="retro-btn min-w-[42px] min-h-[38px] text-sm"
                    title="Вверх (Up)"
                  >
                    ▲
                  </button>
                )}
                {state.keyBindings.includes('Down') && (
                  <button
                    type="button"
                    onClick={() => sendKey('Down')}
                    className="retro-btn min-w-[42px] min-h-[38px] text-sm"
                    title="Вниз (Down)"
                  >
                    ▼
                  </button>
                )}
              </div>
              {state.keyBindings.includes('Right') && (
                <button
                  type="button"
                  onClick={() => sendKey('Right')}
                  className="retro-btn min-w-[42px] min-h-[42px] text-sm"
                  title="Вправо (Right)"
                >
                  ▶
                </button>
              )}
              {state.keyBindings
                .filter((k) => !['Up', 'Down', 'Left', 'Right'].includes(k))
                .map((k) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => sendKey(k)}
                    className="retro-btn min-h-[40px] text-xs"
                  >
                    [{k}]
                  </button>
                ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
