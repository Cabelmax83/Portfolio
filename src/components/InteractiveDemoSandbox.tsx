import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Play, RotateCcw, Pause } from 'lucide-react';
import type { InteractiveSandboxId } from '../types/portfolio';

interface InteractiveDemoSandboxProps {
  sandboxId: InteractiveSandboxId;
}

/* -------------------------------------------------------------------------- */
/* 1. Pathfinder A* Interactive Grid                                          */
/* -------------------------------------------------------------------------- */
const ROWS = 8;
const COLS = 12;
const START_KEY = '1,1';
const END_KEY = '6,10';

function bfsPath(walls: Set<string>): { visited: string[]; path: string[] } {
  const queue: string[] = [START_KEY];
  const seen = new Set<string>([START_KEY]);
  const parent = new Map<string, string>();
  const visitedOrder: string[] = [];

  const dirs = [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
  ];

  while (queue.length > 0) {
    const curr = queue.shift()!;
    visitedOrder.push(curr);
    if (curr === END_KEY) break;
    const [r, c] = curr.split(',').map(Number);
    for (const [dr, dc] of dirs) {
      const nr = r + dr;
      const nc = c + dc;
      if (nr < 0 || nr >= ROWS || nc < 0 || nc >= COLS) continue;
      const next = `${nr},${nc}`;
      if (walls.has(next) || seen.has(next)) continue;
      seen.add(next);
      parent.set(next, curr);
      queue.push(next);
    }
  }

  const path: string[] = [];
  if (seen.has(END_KEY)) {
    let trace: string | undefined = END_KEY;
    while (trace) {
      path.unshift(trace);
      trace = parent.get(trace);
    }
  }
  return { visited: visitedOrder, path };
}

const PathfinderSandbox: React.FC = () => {
  const [walls, setWalls] = useState<Set<string>>(
    () => new Set(['0,4', '1,4', '2,4', '3,4', '4,4', '5,7', '4,7', '3,7', '6,7']),
  );
  const [result, setResult] = useState<{ visited: string[]; path: string[] } | null>(() =>
    bfsPath(new Set(['0,4', '1,4', '2,4', '3,4', '4,4', '5,7', '4,7', '3,7', '6,7'])),
  );

  const toggleWall = (key: string) => {
    if (key === START_KEY || key === END_KEY) return;
    setWalls((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      setResult(bfsPath(next));
      return next;
    });
  };

  const resetGrid = () => {
    const initial = new Set(['0,4', '1,4', '2,4', '3,4', '4,4', '5,7', '4,7', '3,7', '6,7']);
    setWalls(initial);
    setResult(bfsPath(initial));
  };

  const pathSet = useMemo(() => new Set(result?.path ?? []), [result]);
  const visitedSet = useMemo(() => new Set(result?.visited ?? []), [result]);

  return (
    <div className="p-4 sm:p-6 bg-slate-50 dark:bg-zinc-900 rounded-xl border border-slate-200 dark:border-zinc-800">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div className="text-xs sm:text-sm text-slate-600 dark:text-zinc-300">
          <span>Départ (A) · Arrivée (B) · </span>
          <span className="font-mono tabular-nums font-semibold text-slate-900 dark:text-zinc-100">
            {result?.path.length ? `${result.path.length} étapes` : 'Aucun chemin'}
          </span>
        </div>
        <button
          type="button"
          onClick={resetGrid}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] text-xs font-medium bg-white dark:bg-zinc-800 border border-slate-200 dark:border-zinc-700 rounded-lg hover:bg-slate-100 dark:hover:bg-zinc-700 text-slate-800 dark:text-zinc-100 transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Réinitialiser</span>
        </button>
      </div>

      <div
        className="grid gap-1 max-w-md mx-auto select-none"
        style={{ gridTemplateColumns: `repeat(${COLS}, minmax(0, 1fr))` }}
      >
        {Array.from({ length: ROWS * COLS }).map((_, idx) => {
          const r = Math.floor(idx / COLS);
          const c = idx % COLS;
          const key = `${r},${c}`;
          const isStart = key === START_KEY;
          const isEnd = key === END_KEY;
          const isWall = walls.has(key);
          const isPath = pathSet.has(key);
          const isVisited = visitedSet.has(key);

          let cellClass =
            'bg-white dark:bg-zinc-800 border-slate-200 dark:border-zinc-700 hover:border-blue-400';
          if (isStart) cellClass = 'bg-emerald-600 text-white border-emerald-600 font-bold';
          else if (isEnd) cellClass = 'bg-amber-500 text-white border-amber-500 font-bold';
          else if (isWall) cellClass = 'bg-slate-800 dark:bg-zinc-950 border-slate-700 dark:border-zinc-600';
          else if (isPath) cellClass = 'bg-blue-600 border-blue-600';
          else if (isVisited) cellClass = 'bg-blue-100 dark:bg-blue-950/60 border-blue-200 dark:border-blue-900';

          return (
            <button
              key={key}
              type="button"
              onClick={() => toggleWall(key)}
              aria-label={`Cellule ${r + 1}-${c + 1}${isWall ? ' mur' : ''}`}
              className={`aspect-square rounded border text-[10px] font-mono flex items-center justify-center transition-colors duration-100 cursor-pointer ${cellClass}`}
            >
              {isStart ? 'A' : isEnd ? 'B' : ''}
            </button>
          );
        })}
      </div>
      <p className="mt-3 text-center text-xs text-slate-500 dark:text-zinc-400">
        Touchez ou cliquez sur une case pour ajouter ou retirer un obstacle.
      </p>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 2. Orbital Gravity Canvas Sandbox                                          */
/* -------------------------------------------------------------------------- */
const OrbitalSandbox: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [speed, setSpeed] = useState(1);
  const [running, setRunning] = useState(true);
  const speedRef = useRef(speed);
  const runningRef = useRef(running);

  useEffect(() => {
    speedRef.current = speed;
  }, [speed]);

  useEffect(() => {
    runningRef.current = running;
  }, [running]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let angle1 = 0;
    let angle2 = 2.1;
    let angle3 = 4.2;

    const draw = () => {
      const w = canvas.width;
      const h = canvas.height;
      const cx = w / 2;
      const cy = h / 2;

      ctx.fillStyle = '#09090b';
      ctx.fillRect(0, 0, w, h);

      // Orbit rings
      const radii = [56, 94, 134];
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.25)';
      ctx.lineWidth = 1;
      radii.forEach((r) => {
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.stroke();
      });

      // Central core
      ctx.fillStyle = '#2563eb';
      ctx.beginPath();
      ctx.arc(cx, cy, 18, 0, Math.PI * 2);
      ctx.fill();

      if (runningRef.current) {
        angle1 += 0.025 * speedRef.current;
        angle2 += 0.015 * speedRef.current;
        angle3 += 0.009 * speedRef.current;
      }

      const satellites = [
        { r: radii[0], a: angle1, color: '#93c5fd', size: 6 },
        { r: radii[1], a: angle2, color: '#f59e0b', size: 8 },
        { r: radii[2], a: angle3, color: '#34d399', size: 7 },
      ];

      satellites.forEach((sat) => {
        const sx = cx + Math.cos(sat.a) * sat.r;
        const sy = cy + Math.sin(sat.a) * sat.r;
        ctx.fillStyle = sat.color;
        ctx.beginPath();
        ctx.arc(sx, sy, sat.size, 0, Math.PI * 2);
        ctx.fill();
      });

      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <div className="p-4 sm:p-6 bg-slate-50 dark:bg-zinc-900 rounded-xl border border-slate-200 dark:border-zinc-800">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setRunning((r) => !r)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] text-xs font-medium bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors cursor-pointer"
          >
            {running ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{running ? 'Pause' : 'Reprendre'}</span>
          </button>
          <span className="text-xs font-mono tabular-nums text-slate-600 dark:text-zinc-300">
            Vitesse ×{speed.toFixed(1)}
          </span>
        </div>

        <label className="flex items-center gap-2 text-xs text-slate-600 dark:text-zinc-300">
          <span>Vitesse</span>
          <input
            type="range"
            min="0.5"
            max="3"
            step="0.5"
            value={speed}
            onChange={(e) => setSpeed(Number(e.target.value))}
            className="accent-blue-600 cursor-pointer"
          />
        </label>
      </div>
      <canvas
        ref={canvasRef}
        width={520}
        height={300}
        className="w-full max-w-lg mx-auto rounded-lg border border-zinc-800 block"
      />
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 3. NSI Study Timer & Checklist                                             */
/* -------------------------------------------------------------------------- */
const StudyTimerSandbox: React.FC = () => {
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [active, setActive] = useState(false);
  const [topics, setTopics] = useState([
    { id: 't1', label: 'Algorithmes de tri (insertion, sélection)', done: true },
    { id: 't2', label: 'Représentation binaire & complément à 2', done: false },
    { id: 't3', label: 'Architecture Von Neumann & Linux', done: false },
  ]);

  useEffect(() => {
    if (!active) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [active]);

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');

  return (
    <div className="p-4 sm:p-6 bg-slate-50 dark:bg-zinc-900 rounded-xl border border-slate-200 dark:border-zinc-800 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-zinc-800">
        <div>
          <p className="text-xs text-slate-500 dark:text-zinc-400">Session de révision NSI</p>
          <p className="font-mono text-3xl font-bold tabular-nums text-slate-900 dark:text-zinc-50">
            {mins}:{secs}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setActive((a) => !a)}
            className="px-4 py-2 min-h-[40px] text-xs font-semibold bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors cursor-pointer"
          >
            {active ? 'Pause' : 'Démarrer'}
          </button>
          <button
            type="button"
            onClick={() => {
              setActive(false);
              setSecondsLeft(25 * 60);
            }}
            className="px-3 py-2 min-h-[40px] text-xs font-medium bg-white dark:bg-zinc-800 border border-slate-200 dark:border-zinc-700 rounded-lg text-slate-700 dark:text-zinc-200 cursor-pointer"
          >
            25:00
          </button>
        </div>
      </div>

      <div className="space-y-2">
        {topics.map((topic) => (
          <label
            key={topic.id}
            className="flex items-center gap-3 p-2.5 rounded-lg bg-white dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 cursor-pointer"
          >
            <input
              type="checkbox"
              checked={topic.done}
              onChange={() =>
                setTopics((prev) =>
                  prev.map((item) =>
                    item.id === topic.id ? { ...item, done: !item.done } : item,
                  ),
                )
              }
              className="w-4 h-4 accent-blue-600 rounded"
            />
            <span
              className={`text-sm ${
                topic.done
                  ? 'line-through text-slate-400 dark:text-zinc-500'
                  : 'text-slate-800 dark:text-zinc-200'
              }`}
            >
              {topic.label}
            </span>
          </label>
        ))}
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 4. CryptoLab — César & Binary Encoder                                      */
/* -------------------------------------------------------------------------- */
const CipherSandbox: React.FC = () => {
  const [plain, setPlain] = useState('NSI 2026');
  const [shift, setShift] = useState(3);

  const encoded = useMemo(() => {
    return plain
      .split('')
      .map((ch) => {
        const code = ch.charCodeAt(0);
        if (code >= 65 && code <= 90) {
          return String.fromCharCode(((code - 65 + shift) % 26) + 65);
        }
        if (code >= 97 && code <= 122) {
          return String.fromCharCode(((code - 97 + shift) % 26) + 97);
        }
        return ch;
      })
      .join('');
  }, [plain, shift]);

  const binaryPreview = useMemo(() => {
    return plain
      .slice(0, 6)
      .split('')
      .map((c) => c.charCodeAt(0).toString(2).padStart(8, '0'))
      .join(' ');
  }, [plain]);

  return (
    <div className="p-4 sm:p-6 bg-slate-50 dark:bg-zinc-900 rounded-xl border border-slate-200 dark:border-zinc-800 space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="sm:col-span-2">
          <label className="block text-xs font-medium text-slate-600 dark:text-zinc-400 mb-1">
            Message source
          </label>
          <input
            type="text"
            value={plain}
            maxLength={40}
            onChange={(e) => setPlain(e.target.value)}
            className="w-full px-3 py-2 text-sm bg-white dark:bg-zinc-950 border border-slate-200 dark:border-zinc-700 rounded-lg text-slate-900 dark:text-zinc-100"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-600 dark:text-zinc-400 mb-1">
            Décalage César : <span className="font-mono font-semibold">+{shift}</span>
          </label>
          <input
            type="range"
            min="1"
            max="25"
            value={shift}
            onChange={(e) => setShift(Number(e.target.value))}
            className="w-full accent-blue-600 mt-2 cursor-pointer"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="p-3 rounded-lg bg-white dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800">
          <p className="text-xs text-slate-500 dark:text-zinc-400 mb-1">Sortie chiffrée</p>
          <p className="font-mono text-sm font-semibold text-blue-600 dark:text-blue-400 break-all">
            {encoded || '—'}
          </p>
        </div>
        <div className="p-3 rounded-lg bg-white dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800">
          <p className="text-xs text-slate-500 dark:text-zinc-400 mb-1">Octets ASCII (6 premiers)</p>
          <p className="font-mono text-xs text-slate-700 dark:text-zinc-300 break-all">
            {binaryPreview || '—'}
          </p>
        </div>
      </div>
    </div>
  );
};

export const InteractiveDemoSandbox: React.FC<InteractiveDemoSandboxProps> = ({ sandboxId }) => {
  switch (sandboxId) {
    case 'pathfinder':
      return <PathfinderSandbox />;
    case 'orbital':
      return <OrbitalSandbox />;
    case 'study-timer':
      return <StudyTimerSandbox />;
    case 'cipher':
      return <CipherSandbox />;
    default:
      return null;
  }
};
