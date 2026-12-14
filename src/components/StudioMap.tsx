import React, { useEffect, useState, useRef, useCallback } from 'react';
import {
  ChevronUp,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Check,
  RotateCcw,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import {
  GRID_COLS,
  GRID_ROWS,
  START_POSITION,
  STUDIO_BOOTHS,
  PIPELINE_STEPS,
  StudioBooth,
} from '../data/departmentData';
import { FemaleCreatorSprite, MediaBoothArtwork } from './StudioBoothSprite';
import { playStepSound, playShutterSound } from '../utils/studioAudio';

interface StudioMapProps {
  visitedIds: string[];
  missionDone: boolean;
  aptitudeDone: boolean;
  soundEnabled: boolean;
  activeBoothId: string | null;
  onOpenBooth: (booth: StudioBooth) => void;
  onResetProgress: () => void;
}

const boothCoordKey = (x: number, y: number) => `${x},${y}`;
const BOOTH_BY_COORD = new Map<string, StudioBooth>(
  STUDIO_BOOTHS.map((b) => [boothCoordKey(b.gridX, b.gridY), b])
);

function findShortestPath(
  start: { x: number; y: number },
  target: { x: number; y: number }
): { x: number; y: number }[] {
  if (start.x === target.x && start.y === target.y) return [];
  const queue: { x: number; y: number; path: { x: number; y: number }[] }[] = [
    { x: start.x, y: start.y, path: [] },
  ];
  const visited = new Set<string>([boothCoordKey(start.x, start.y)]);
  const dirs = [
    { dx: 0, dy: -1 },
    { dx: 0, dy: 1 },
    { dx: -1, dy: 0 },
    { dx: 1, dy: 0 },
  ];

  while (queue.length > 0) {
    const curr = queue.shift()!;
    for (const d of dirs) {
      const nx = curr.x + d.dx;
      const ny = curr.y + d.dy;
      if (nx < 0 || nx >= GRID_COLS || ny < 0 || ny >= GRID_ROWS) continue;
      const key = boothCoordKey(nx, ny);
      if (visited.has(key)) continue;
      if (BOOTH_BY_COORD.has(key)) continue;
      const nextPath = [...curr.path, { x: nx, y: ny }];
      if (nx === target.x && ny === target.y) return nextPath;
      visited.add(key);
      queue.push({ x: nx, y: ny, path: nextPath });
    }
  }
  return [];
}

function getBestAdjacentWalkable(
  from: { x: number; y: number },
  booth: StudioBooth
): { x: number; y: number } | null {
  const candidates = [
    { x: booth.gridX, y: booth.gridY + 1 },
    { x: booth.gridX, y: booth.gridY - 1 },
    { x: booth.gridX - 1, y: booth.gridY },
    { x: booth.gridX + 1, y: booth.gridY },
  ].filter(
    (c) =>
      c.x >= 0 &&
      c.x < GRID_COLS &&
      c.y >= 0 &&
      c.y < GRID_ROWS &&
      !BOOTH_BY_COORD.has(boothCoordKey(c.x, c.y))
  );

  let best: { x: number; y: number } | null = null;
  let bestLen = Infinity;
  for (const cand of candidates) {
    if (cand.x === from.x && cand.y === from.y) return cand;
    const path = findShortestPath(from, cand);
    if (path.length > 0 && path.length < bestLen) {
      bestLen = path.length;
      best = cand;
    }
  }
  return best;
}

export const StudioMap: React.FC<StudioMapProps> = ({
  visitedIds,
  missionDone,
  aptitudeDone,
  soundEnabled,
  activeBoothId,
  onOpenBooth,
  onResetProgress,
}) => {
  const [playerPos, setPlayerPos] = useState(START_POSITION);
  const [facing, setFacing] = useState<'down' | 'up' | 'left' | 'right'>('up');
  const [hoveredBooth, setHoveredBooth] = useState<StudioBooth | null>(null);
  const walkQueueRef = useRef<{ x: number; y: number }[]>([]);
  const pendingBoothRef = useRef<StudioBooth | null>(null);

  const nearbyBooth = STUDIO_BOOTHS.find(
    (b) => Math.abs(b.gridX - playerPos.x) + Math.abs(b.gridY - playerPos.y) === 1
  );
  const inspectorBooth = hoveredBooth ?? nearbyBooth ?? null;

  const stepWalk = useCallback(
    (dx: number, dy: number) => {
      if (activeBoothId) return;
      if (dx === 1) setFacing('right');
      else if (dx === -1) setFacing('left');
      else if (dy === 1) setFacing('down');
      else if (dy === -1) setFacing('up');

      const nx = playerPos.x + dx;
      const ny = playerPos.y + dy;
      if (nx < 0 || nx >= GRID_COLS || ny < 0 || ny >= GRID_ROWS) return;

      const hitBooth = BOOTH_BY_COORD.get(boothCoordKey(nx, ny));
      if (hitBooth) {
        walkQueueRef.current = [];
        pendingBoothRef.current = null;
        playShutterSound(soundEnabled);
        onOpenBooth(hitBooth);
        return;
      }

      walkQueueRef.current = [];
      pendingBoothRef.current = null;
      playStepSound(soundEnabled);
      setPlayerPos({ x: nx, y: ny });
    },
    [activeBoothId, onOpenBooth, playerPos.x, playerPos.y, soundEnabled]
  );

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (activeBoothId) return;
      const key = e.key;
      if (key === 'ArrowUp' || key === 'w' || key === 'W') {
        e.preventDefault();
        stepWalk(0, -1);
      } else if (key === 'ArrowDown' || key === 's' || key === 'S') {
        e.preventDefault();
        stepWalk(0, 1);
      } else if (key === 'ArrowLeft' || key === 'a' || key === 'A') {
        e.preventDefault();
        stepWalk(-1, 0);
      } else if (key === 'ArrowRight' || key === 'd' || key === 'D') {
        e.preventDefault();
        stepWalk(1, 0);
      } else if (key === 'Enter' || key === ' ') {
        if (nearbyBooth) {
          e.preventDefault();
          playShutterSound(soundEnabled);
          onOpenBooth(nearbyBooth);
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeBoothId, nearbyBooth, onOpenBooth, soundEnabled, stepWalk]);

  useEffect(() => {
    if (walkQueueRef.current.length === 0) return;
    const timer = window.setTimeout(() => {
      const nextTile = walkQueueRef.current.shift();
      if (!nextTile) return;
      if (nextTile.x > playerPos.x) setFacing('right');
      else if (nextTile.x < playerPos.x) setFacing('left');
      else if (nextTile.y > playerPos.y) setFacing('down');
      else if (nextTile.y < playerPos.y) setFacing('up');

      playStepSound(soundEnabled);
      setPlayerPos(nextTile);

      if (walkQueueRef.current.length === 0 && pendingBoothRef.current) {
        const targetBooth = pendingBoothRef.current;
        pendingBoothRef.current = null;
        window.setTimeout(() => {
          playShutterSound(soundEnabled);
          onOpenBooth(targetBooth);
        }, 140);
      }
    }, 115);

    return () => window.clearTimeout(timer);
  }, [onOpenBooth, playerPos, soundEnabled]);

  const handleTileClick = (x: number, y: number) => {
    const booth = BOOTH_BY_COORD.get(boothCoordKey(x, y));
    if (booth) {
      const dist = Math.abs(booth.gridX - playerPos.x) + Math.abs(booth.gridY - playerPos.y);
      if (dist <= 1) {
        playShutterSound(soundEnabled);
        onOpenBooth(booth);
        return;
      }
      const adj = getBestAdjacentWalkable(playerPos, booth);
      if (!adj) {
        onOpenBooth(booth);
        return;
      }
      const path = findShortestPath(playerPos, adj);
      walkQueueRef.current = path;
      pendingBoothRef.current = booth;
      if (path.length > 0) {
        const first = walkQueueRef.current.shift()!;
        playStepSound(soundEnabled);
        setPlayerPos(first);
        if (walkQueueRef.current.length === 0) {
          pendingBoothRef.current = null;
          window.setTimeout(() => {
            playShutterSound(soundEnabled);
            onOpenBooth(booth);
          }, 130);
        }
      }
      return;
    }

    pendingBoothRef.current = null;
    const path = findShortestPath(playerPos, { x, y });
    if (path.length > 0) {
      walkQueueRef.current = path;
      const first = walkQueueRef.current.shift()!;
      playStepSound(soundEnabled);
      setPlayerPos(first);
    }
  };

  const openById = (id: string) => {
    const found = STUDIO_BOOTHS.find((b) => b.id === id);
    if (found) {
      playShutterSound(soundEnabled);
      onOpenBooth(found);
    }
  };

  const progressPct = Math.round((visitedIds.length / STUDIO_BOOTHS.length) * 100);

  return (
    <section className="mx-auto w-full max-w-[1440px] px-4 pb-8 pt-6 sm:px-8 sm:pt-8">
      {/* Warm Editorial Hero Header */}
      <div className="mb-6 flex flex-col justify-between gap-4 border-b border-[#DFD4C2] pb-6 lg:flex-row lg:items-end">
        <div>
          <p className="font-mono-hud text-xs font-semibold tracking-wider text-[#B85928]">
            2026 신입생 예비소집 · 예산예화여자고등학교 미디어콘텐츠과
          </p>
          <h1 className="mt-2 font-editorial text-2xl font-bold tracking-tight text-navy-950 sm:text-4xl">
            “3년 뒤, 여러분은 어떻게 성장할까요?”
          </h1>
          <p className="mt-2 text-sm text-navy-700 sm:text-[15px]">
            상상을 콘텐츠로 만드는 곳 — 정문 산책로를 따라 스튜디오 부스들을 걸으며 체험해보세요.
          </p>
        </div>

        {/* Camera Viewfinder HUD + Warm Stamp Progress */}
        <div className="flex shrink-0 flex-col items-start gap-2 lg:items-end">
          <div className="flex items-center gap-3 font-mono-hud text-xs text-navy-700">
            <span>1/50</span>
            <span className="text-[#CBBCA6]">·</span>
            <span>F 2.8</span>
            <span className="text-[#CBBCA6]">·</span>
            <span>ISO 100</span>
            <span className="text-[#CBBCA6]">·</span>
            <span className="font-bold text-[#B85928]">
              {visitedIds.length}/{STUDIO_BOOTHS.length} VISITED
            </span>
          </div>
          <div className="h-1.5 w-48 overflow-hidden rounded-full bg-[#E3D7C4]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#D07A45] to-[#E8B354] transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      </div>

      {/* Main 2-Column Stage */}
      <div className="grid gap-6 lg:grid-cols-12 lg:items-stretch">
        {/* Left/Center: Warm Illustrated 11x7 Campus Map with Real Walkways */}
        <div className="flex flex-col lg:col-span-8 xl:col-span-9">
          <div className="warm-campus-grounds relative flex-1 overflow-hidden rounded-2xl border-2 border-[#D4C6B0] p-4 shadow-[0_18px_48px_rgba(65,50,36,0.12)] sm:p-6">
            {/* Desktop/Tablet 11x7 Campus Lawn & Road Network */}
            <div className="relative mx-auto hidden aspect-[11/7] w-full sm:block">
              {/* Real Campus Road & Garden Illustration Layer */}
              <svg
                viewBox="0 0 1100 700"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full"
              >
                {/* Garden Lawn Islands beneath Booth Rows (Rows 1, 3, 5) */}
                <rect x="92" y="96" width="116" height="108" rx="18" fill="#D5D9BE" />
                <rect x="392" y="96" width="116" height="108" rx="18" fill="#D5D9BE" />
                <rect x="592" y="96" width="116" height="108" rx="18" fill="#D5D9BE" />
                <rect x="892" y="96" width="116" height="108" rx="18" fill="#D5D9BE" />

                <rect x="92" y="296" width="116" height="108" rx="18" fill="#D5D9BE" />
                <rect x="392" y="296" width="116" height="108" rx="18" fill="#D5D9BE" />
                <rect x="592" y="296" width="116" height="108" rx="18" fill="#D5D9BE" />
                <rect x="892" y="296" width="116" height="108" rx="18" fill="#D5D9BE" />

                <rect x="92" y="496" width="116" height="108" rx="18" fill="#D5D9BE" />
                <rect x="392" y="496" width="116" height="108" rx="18" fill="#D5D9BE" />
                <rect x="592" y="496" width="116" height="108" rx="18" fill="#D5D9BE" />
                <rect x="892" y="496" width="116" height="108" rx="18" fill="#D5D9BE" />

                {/* Road Curb / Border Layer (Warm Taupe Stone Curb #C7B8A1) */}
                <g fill="#C7B8A1">
                  {/* Horizontal Curbs (y=0, 2, 4, 6) */}
                  <rect x="8" y="8" width="1084" height="84" rx="22" />
                  <rect x="8" y="208" width="1084" height="84" rx="22" />
                  <rect x="8" y="408" width="1084" height="84" rx="22" />
                  <rect x="8" y="608" width="1084" height="84" rx="22" />
                  {/* Vertical Curbs (x=0, 2-3, 5, 7-8, 10) */}
                  <rect x="8" y="8" width="84" height="684" rx="22" />
                  <rect x="208" y="8" width="184" height="684" rx="22" />
                  <rect x="508" y="8" width="84" height="684" rx="22" />
                  <rect x="708" y="8" width="184" height="684" rx="22" />
                  <rect x="1008" y="8" width="84" height="684" rx="22" />
                </g>

                {/* Paved Cream Sandstone Road Surface (#FAF5EB) */}
                <g fill="#FAF5EB">
                  {/* Horizontal Paved Roads */}
                  <rect x="14" y="14" width="1072" height="72" rx="18" />
                  <rect x="14" y="214" width="1072" height="72" rx="18" />
                  <rect x="14" y="414" width="1072" height="72" rx="18" />
                  <rect x="14" y="614" width="1072" height="72" rx="18" />
                  {/* Vertical Paved Avenues & Courtyards */}
                  <rect x="14" y="14" width="72" height="672" rx="18" />
                  <rect x="214" y="14" width="172" height="672" rx="18" />
                  <rect x="514" y="14" width="72" height="672" rx="18" />
                  <rect x="714" y="14" width="172" height="672" rx="18" />
                  <rect x="1014" y="14" width="72" height="672" rx="18" />
                </g>

                {/* Subtle Paving Tile Seams & Center Walkway Lines */}
                <g stroke="#E3D7C4" strokeWidth="1.5" strokeDasharray="10 12" strokeLinecap="round">
                  <line x1="50" y1="50" x2="1050" y2="50" />
                  <line x1="50" y1="250" x2="1050" y2="250" />
                  <line x1="50" y1="450" x2="1050" y2="450" />
                  <line x1="50" y1="650" x2="1050" y2="650" />
                  <line x1="50" y1="50" x2="50" y2="650" />
                  <line x1="1050" y1="50" x2="1050" y2="650" />
                </g>

                {/* Central Main Boulevard Warm Brick Stepping Runner (x=5) */}
                <line x1="550" y1="40" x2="550" y2="635" stroke="#DFC39B" strokeWidth="4" strokeDasharray="14 14" strokeLinecap="round" />

                {/* Courtyard Plaza Medallions in 2-col wide Avenues (x=2..3 & x=7..8) */}
                <g fill="#F0E6D6" stroke="#D5C4AC" strokeWidth="1.5">
                  <rect x="242" y="122" width="116" height="56" rx="14" />
                  <rect x="742" y="122" width="116" height="56" rx="14" />
                  <rect x="242" y="322" width="116" height="56" rx="14" />
                  <rect x="742" y="322" width="116" height="56" rx="14" />
                  <rect x="242" y="522" width="116" height="56" rx="14" />
                  <rect x="742" y="522" width="116" height="56" rx="14" />
                </g>
                {/* Small Decorative Trees inside Courtyard Planters & Gate Corners */}
                {[
                  [272, 150], [328, 150],
                  [772, 150], [828, 150],
                  [272, 350], [328, 350],
                  [772, 350], [828, 350],
                  [272, 550], [328, 550],
                  [772, 550], [828, 550],
                ].map(([cx, cy], idx) => (
                  <g key={`${cx}-${cy}`}>
                    <circle cx={cx} cy={cy + 2} r="13" fill="#B9C39F" />
                    <circle
                      cx={cx}
                      cy={cy - 1}
                      r="10"
                      fill={idx % 3 === 0 ? '#D99E5B' : '#9AA97E'}
                    />
                  </g>
                ))}

                {/* Entrance Stepping Pads Connecting Road to Each Booth */}
                {[150, 450, 650, 950].map((bx) =>
                  [198, 398, 598].map((by) => (
                    <rect
                      key={`${bx}-${by}`}
                      x={bx - 16}
                      y={by}
                      width="32"
                      height="14"
                      rx="4"
                      fill="#E7D8C3"
                    />
                  ))
                )}

                {/* Crosswalk & Main Gate Entrance Arch at (5,6) */}
                <g fill="#E5CFB2">
                  <rect x="518" y="618" width="10" height="22" rx="2" />
                  <rect x="534" y="618" width="10" height="22" rx="2" />
                  <rect x="556" y="618" width="10" height="22" rx="2" />
                  <rect x="572" y="618" width="10" height="22" rx="2" />
                </g>
                <rect x="498" y="638" width="12" height="52" rx="3" fill="#3B3129" />
                <rect x="590" y="638" width="12" height="52" rx="3" fill="#3B3129" />
                <path d="M504 642 Q550 618 596 642" fill="none" stroke="#C86D3B" strokeWidth="3.5" strokeLinecap="round" />
                <rect x="512" y="683" width="76" height="15" rx="4" fill="#2C241E" />
                <text x="550" y="694" textAnchor="middle" fill="#FCF9F2" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">
                  MAIN GATE
                </text>
              </svg>

              {/* 11x7 Interactive Grid */}
              <div
                className="relative z-10 grid h-full w-full grid-cols-11 grid-rows-7 gap-1.5"
                role="grid"
                aria-label="미디어콘텐츠과 2D 스튜디오 맵"
              >
                {Array.from({ length: GRID_ROWS }).map((_, y) =>
                  Array.from({ length: GRID_COLS }).map((__, x) => {
                    const booth = BOOTH_BY_COORD.get(boothCoordKey(x, y));
                    const isVisited = booth ? visitedIds.includes(booth.id) : false;
                    const isNearby =
                      booth &&
                      Math.abs(booth.gridX - playerPos.x) + Math.abs(booth.gridY - playerPos.y) <= 1;

                    if (booth) {
                      const isInteractive = booth.category === 'interactive';
                      return (
                        <button
                          key={boothCoordKey(x, y)}
                          type="button"
                          onClick={() => handleTileClick(x, y)}
                          onMouseEnter={() => setHoveredBooth(booth)}
                          onMouseLeave={() => setHoveredBooth(null)}
                          title={`${booth.number}. ${booth.title}`}
                          className={`group relative flex flex-col items-center justify-between overflow-hidden rounded-xl border pb-1.5 pt-0 text-center transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-[#D07A45] ${
                            isNearby
                              ? 'scale-[1.06] border-[#E8B354] bg-navy-950 text-[#FCF9F2] shadow-[0_10px_24px_rgba(33,27,23,0.34)]'
                              : isInteractive
                                ? 'border-[#E8B354]/80 bg-navy-900 text-[#FCF9F2] shadow-md hover:-translate-y-0.5 hover:border-[#E8B354] hover:bg-navy-800'
                                : 'border-[#4A3D33] bg-navy-900 text-[#FCF9F2] shadow-md hover:-translate-y-0.5 hover:border-[#D07A45] hover:bg-navy-800'
                          }`}
                        >
                          {/* Cinema Clapperboard Top Strip */}
                          <div
                            aria-hidden="true"
                            className="h-2.5 w-full shrink-0"
                            style={{
                              backgroundImage: isInteractive
                                ? 'repeating-linear-gradient(-45deg, rgba(232,179,84,0.7) 0 4px, transparent 4px 8px)'
                                : 'repeating-linear-gradient(-45deg, rgba(208,122,69,0.5) 0 4px, transparent 4px 8px)',
                            }}
                          />

                          <div className="flex w-full flex-1 flex-col items-center justify-center px-1">
                            <span
                              className={`font-mono-hud text-[9px] font-bold leading-none md:text-[10px] ${
                                isInteractive ? 'text-gold-300' : 'text-[#E69D6C]'
                              }`}
                            >
                              {booth.number}
                            </span>

                            <div className="my-0.5 flex items-center justify-center">
                              <MediaBoothArtwork boothId={booth.id} tone="dark" />
                            </div>

                            <span className="line-clamp-1 w-full text-[9px] font-bold leading-tight text-[#FCF9F2] md:text-[10px]">
                              {booth.shortTitle}
                            </span>
                          </div>

                          {isVisited && (
                            <span
                              aria-label="방문 완료"
                              className="absolute right-1 top-3 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-gold-300 text-navy-950 shadow"
                            >
                              <Check className="h-2.5 w-2.5 stroke-[3]" />
                            </span>
                          )}
                        </button>
                      );
                    }

                    return (
                      <button
                        key={boothCoordKey(x, y)}
                        type="button"
                        onClick={() => handleTileClick(x, y)}
                        aria-label={`산책로 (${x + 1}, ${y + 1})로 이동`}
                        className="group relative rounded-lg transition-colors hover:bg-[#D07A45]/10 focus:outline-none"
                      >
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#C86D3B]/0 transition-colors group-hover:bg-[#C86D3B]/55"
                        />
                      </button>
                    );
                  })
                )}

                {/* Female Student Creator Sprite */}
                <div
                  aria-hidden="true"
                  className="player-token pointer-events-none absolute left-0 top-0 z-20 flex items-center justify-center"
                  style={{
                    width: `calc((100% - ${(GRID_COLS - 1) * 6}px) / ${GRID_COLS})`,
                    height: `calc((100% - ${(GRID_ROWS - 1) * 6}px) / ${GRID_ROWS})`,
                    transform: `translate3d(calc(${playerPos.x * 100}% + ${playerPos.x * 6}px), calc(${playerPos.y * 100}% + ${playerPos.y * 6}px), 0)`,
                  }}
                >
                  <FemaleCreatorSprite facing={facing} />
                </div>
              </div>
            </div>

            {/* Mobile Card Layout */}
            <div className="grid grid-cols-2 gap-2.5 sm:hidden">
              {STUDIO_BOOTHS.map((booth) => {
                const isVisited = visitedIds.includes(booth.id);
                const isInteractive = booth.category === 'interactive';
                return (
                  <button
                    key={booth.id}
                    type="button"
                    onClick={() => {
                      playShutterSound(soundEnabled);
                      onOpenBooth(booth);
                    }}
                    className={`relative flex items-start gap-2.5 overflow-hidden rounded-xl border p-3 text-left text-[#FCF9F2] transition-colors ${
                      isInteractive
                        ? 'border-[#E8B354]/75 bg-navy-900'
                        : 'border-[#4A3D33] bg-navy-900'
                    }`}
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-navy-950">
                      <MediaBoothArtwork boothId={booth.id} tone="dark" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <span
                        className={`block font-mono-hud text-[10px] font-bold ${
                          isInteractive ? 'text-gold-300' : 'text-[#E69D6C]'
                        }`}
                      >
                        {booth.number} · {booth.categoryLabel}
                      </span>
                      <span className="mt-0.5 block truncate text-xs font-bold">
                        {booth.shortTitle}
                      </span>
                    </div>
                    {isVisited && <Check className="h-4 w-4 shrink-0 text-gold-300" />}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Warm Linen Storyboard Inspector Panel */}
        <aside className="flex flex-col justify-between rounded-2xl border border-[#DDD0BC] bg-paper-100 p-6 text-navy-950 shadow-[0_14px_38px_rgba(65,50,36,0.08)] lg:col-span-4 xl:col-span-3">
          {inspectorBooth ? (
            <div className="flex flex-1 flex-col justify-between">
              <div>
                <div className="flex items-center justify-between border-b border-[#E7DCC9] pb-3 font-mono-hud text-xs font-bold text-[#B85928]">
                  <span>
                    {nearbyBooth && inspectorBooth.id === nearbyBooth.id
                      ? `ARRIVED · ${inspectorBooth.number}`
                      : `PREVIEW · ${inspectorBooth.number}`}
                  </span>
                  <span>{inspectorBooth.pdfPageRef}</span>
                </div>

                <div className="mt-4 flex items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy-950 text-white">
                    <MediaBoothArtwork boothId={inspectorBooth.id} tone="dark" />
                  </div>
                  <div>
                    <span className="block font-mono-hud text-[10px] font-bold text-navy-700">
                      {inspectorBooth.categoryLabel}
                    </span>
                    <h2 className="font-editorial text-lg font-bold leading-snug text-navy-950">
                      {inspectorBooth.shortTitle}
                    </h2>
                  </div>
                </div>

                <p className="mt-3 text-sm font-bold leading-snug text-navy-900">
                  {inspectorBooth.title}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-navy-700">
                  {inspectorBooth.subtitle}
                </p>

                <div className="mt-4 rounded-xl border border-[#E7DCC9] bg-white p-3.5 text-xs leading-relaxed text-navy-700">
                  {inspectorBooth.directorNote}
                </div>
              </div>

              <div className="mt-6">
                <button
                  type="button"
                  onClick={() => {
                    playShutterSound(soundEnabled);
                    onOpenBooth(inspectorBooth);
                  }}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-navy-950 px-4 py-3 text-sm font-bold text-[#FAF6EE] transition-colors hover:bg-[#C86D3B]"
                >
                  <span>부스 상세 열기</span>
                  <ArrowRight className="h-4 w-4 text-gold-300" />
                </button>
              </div>
            </div>
          ) : (
            <div className="flex flex-1 flex-col justify-between">
              <div>
                <div className="flex items-center justify-between border-b border-[#E7DCC9] pb-3 font-mono-hud text-[11px] font-bold tracking-wider text-[#B85928]">
                  <span>STUDIO INSPECTOR</span>
                  <span>2026</span>
                </div>
                <h2 className="mt-3 font-editorial text-xl font-bold leading-snug text-navy-950">
                  예산예화여고
                  <br />
                  미디어콘텐츠과
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-navy-700">
                  정문에서 출발했습니다. 따뜻한 산책로를 클릭하거나 방향키(WASD)로 걸어가 부스에 입장해보세요.
                </p>

                {/* Architectural Line Sketch of School Gate */}
                <div className="mt-4 flex items-center justify-center rounded-xl border border-[#E5D8C3] bg-[#F2E9DA] p-3">
                  <svg viewBox="0 0 240 100" className="h-20 w-full max-w-[210px]" fill="none">
                    <path d="M12 88 L228 88" stroke="#2C241E" strokeWidth="1.5" />
                    <rect x="62" y="26" width="116" height="62" fill="#FCF9F2" stroke="#54463B" strokeWidth="1.3" />
                    <line x1="62" y1="45" x2="178" y2="45" stroke="#54463B" strokeWidth="1" />
                    <line x1="62" y1="65" x2="178" y2="65" stroke="#54463B" strokeWidth="1" />
                    <rect x="36" y="38" width="18" height="50" fill="#E6D9C5" stroke="#2C241E" strokeWidth="1.5" />
                    <rect x="186" y="38" width="18" height="50" fill="#E6D9C5" stroke="#2C241E" strokeWidth="1.5" />
                    <rect x="82" y="10" width="76" height="14" rx="2" fill="#2C241E" />
                    <text x="120" y="20" textAnchor="middle" fill="#FCF9F2" fontSize="7.5" fontWeight="700">
                      예산예화여자고등학교
                    </text>
                  </svg>
                </div>

                {/* Clean 5-Step Pipeline Index */}
                <div className="mt-4 border-t border-[#E7DCC9] pt-4">
                  <p className="font-mono-hud text-[11px] font-bold text-[#B85928]">
                    5단계 제작 과정 바로가기
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {PIPELINE_STEPS.map((st) => (
                      <button
                        key={st.step}
                        type="button"
                        onClick={() => openById('pipeline')}
                        className="rounded-md border border-[#DFD2BE] bg-white px-2.5 py-1 text-xs font-bold text-navy-900 transition-colors hover:border-navy-950 hover:bg-navy-950 hover:text-white"
                      >
                        {st.step} {st.name}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-5 space-y-2 border-t border-[#E7DCC9] pt-4">
                <button
                  type="button"
                  onClick={() => openById('pipeline-mission')}
                  className="flex w-full items-center justify-between rounded-xl bg-navy-950 px-4 py-2.5 text-left text-xs font-bold text-[#FAF6EE] transition-colors hover:bg-[#C86D3B]"
                >
                  <span className="flex items-center gap-1.5">
                    <Sparkles className="h-3.5 w-3.5 text-gold-300" />
                    5단계 제작 미션 {missionDone ? '· 완료' : '시작'}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 text-gold-300" />
                </button>
                <button
                  type="button"
                  onClick={() => openById('aptitude-quiz')}
                  className="flex w-full items-center justify-between rounded-xl border border-[#DFD2BE] bg-white px-4 py-2.5 text-left text-xs font-bold text-navy-950 transition-colors hover:border-navy-950"
                >
                  <span>크리에이터 성향 테스트 {aptitudeDone ? '· 완료' : ''}</span>
                  <ArrowRight className="h-3.5 w-3.5 text-navy-700" />
                </button>
              </div>
            </div>
          )}

          {/* Discreet D-Pad & Reset Footer */}
          <div className="mt-5 flex items-center justify-between border-t border-[#E7DCC9] pt-3">
            <div className="hidden items-center gap-1 sm:flex">
              <button
                type="button"
                onClick={() => stepWalk(-1, 0)}
                aria-label="왼쪽으로 이동"
                className="flex h-7 w-7 items-center justify-center rounded border border-[#DFD2BE] bg-white text-navy-900 hover:bg-navy-950 hover:text-white"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => stepWalk(0, -1)}
                aria-label="위로 이동"
                className="flex h-7 w-7 items-center justify-center rounded border border-[#DFD2BE] bg-white text-navy-900 hover:bg-navy-950 hover:text-white"
              >
                <ChevronUp className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => stepWalk(0, 1)}
                aria-label="아래로 이동"
                className="flex h-7 w-7 items-center justify-center rounded border border-[#DFD2BE] bg-white text-navy-900 hover:bg-navy-950 hover:text-white"
              >
                <ChevronDown className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => stepWalk(1, 0)}
                aria-label="오른쪽으로 이동"
                className="flex h-7 w-7 items-center justify-center rounded border border-[#DFD2BE] bg-white text-navy-900 hover:bg-navy-950 hover:text-white"
              >
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>

            {visitedIds.length > 0 ? (
              <button
                type="button"
                onClick={onResetProgress}
                className="inline-flex items-center gap-1 text-[11px] font-semibold text-navy-700 hover:text-navy-950"
              >
                <RotateCcw className="h-3 w-3" />
                기록 초기화
              </button>
            ) : (
              <span className="font-mono-hud text-[11px] text-[#8E7D6B]">WASD / CLICK</span>
            )}
          </div>
        </aside>
      </div>
    </section>
  );
};
