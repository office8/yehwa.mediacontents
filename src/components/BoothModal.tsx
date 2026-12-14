import React, { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, CheckCircle2, Camera } from 'lucide-react';
import { STUDIO_BOOTHS, StudioBooth } from '../data/departmentData';
import { BoothVisual } from './BoothVisuals';
import { PipelineMissionChallenge, AptitudeQuiz } from './InteractiveMissions';

interface BoothModalProps {
  booth: StudioBooth | null;
  visitedIds: string[];
  missionDone: boolean;
  aptitudeResult: 'video' | 'design' | 'hybrid' | null;
  soundEnabled: boolean;
  onClose: () => void;
  onSelectBooth: (booth: StudioBooth) => void;
  onCompleteMission: () => void;
  onSaveAptitude: (res: 'video' | 'design' | 'hybrid') => void;
}

export const BoothModal: React.FC<BoothModalProps> = ({
  booth,
  visitedIds,
  missionDone,
  aptitudeResult,
  soundEnabled,
  onClose,
  onSelectBooth,
  onCompleteMission,
  onSaveAptitude,
}) => {
  useEffect(() => {
    if (!booth) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft') {
        const idx = STUDIO_BOOTHS.findIndex((b) => b.id === booth.id);
        const prev = STUDIO_BOOTHS[(idx - 1 + STUDIO_BOOTHS.length) % STUDIO_BOOTHS.length];
        onSelectBooth(prev);
      } else if (e.key === 'ArrowRight') {
        const idx = STUDIO_BOOTHS.findIndex((b) => b.id === booth.id);
        const next = STUDIO_BOOTHS[(idx + 1) % STUDIO_BOOTHS.length];
        onSelectBooth(next);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [booth, onClose, onSelectBooth]);

  if (!booth) return null;

  const currentIdx = STUDIO_BOOTHS.findIndex((b) => b.id === booth.id);
  const prevBooth = STUDIO_BOOTHS[(currentIdx - 1 + STUDIO_BOOTHS.length) % STUDIO_BOOTHS.length];
  const nextBooth = STUDIO_BOOTHS[(currentIdx + 1) % STUDIO_BOOTHS.length];
  const isVisited = visitedIds.includes(booth.id);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/80 p-3 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booth-modal-title"
      onClick={onClose}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-sky-400/35 bg-paper-100 text-navy-950 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Navy Camera HUD Header */}
        <div className="flex items-center justify-between gap-4 bg-navy-900 px-5 py-3.5 text-white sm:px-6">
          <div className="flex flex-wrap items-center gap-2 font-mono-hud text-xs text-sky-300">
            <span className="font-bold text-gold-300">BOOTH {booth.number}</span>
            <span className="text-slate-500">·</span>
            <span>{booth.categoryLabel}</span>
            <span className="hidden text-slate-500 sm:inline">·</span>
            <span className="hidden text-slate-300 sm:inline">{booth.cameraMeta}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="창 닫기"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-sky-400/25 bg-navy-800 text-slate-200 transition-colors hover:bg-navy-700 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable Editorial Body */}
        <div className="studio-scroll flex-1 overflow-y-auto px-5 py-5 sm:px-7 sm:py-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono-hud text-xs font-bold tracking-wider text-navy-700">
              {booth.pdfPageRef}
            </span>
            {isVisited && (
              <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700">
                <CheckCircle2 className="h-3.5 w-3.5" />
                탐험 스탬프 완료
              </span>
            )}
          </div>

          <h2
            id="booth-modal-title"
            className="mt-1.5 font-display text-2xl font-extrabold leading-tight tracking-tight text-navy-950 sm:text-3xl"
          >
            {booth.title}
          </h2>
          <p className="mt-1.5 text-sm font-medium text-navy-700 sm:text-base">{booth.subtitle}</p>

          {/* Bespoke Visual Module */}
          {booth.visualType !== 'mission' && booth.visualType !== 'aptitude' && (
            <div className="mt-5">
              <BoothVisual type={booth.visualType} />
            </div>
          )}

          {/* Summary Copy */}
          <p className="mt-5 text-sm leading-relaxed text-slate-700 sm:text-[15px]">{booth.summary}</p>

          {/* Interactive Modules for Booth 10 & 11 */}
          {booth.visualType === 'mission' && (
            <div className="mt-5">
              <PipelineMissionChallenge
                completed={missionDone}
                soundEnabled={soundEnabled}
                onComplete={onCompleteMission}
              />
            </div>
          )}

          {booth.visualType === 'aptitude' && (
            <div className="mt-5">
              <AptitudeQuiz
                savedResult={aptitudeResult}
                soundEnabled={soundEnabled}
                onSaveResult={onSaveAptitude}
                onNavigateBooth={(id) => {
                  const found = STUDIO_BOOTHS.find((b) => b.id === id);
                  if (found) onSelectBooth(found);
                }}
              />
            </div>
          )}

          {/* Clean Key Highlights List */}
          <div className="mt-6 space-y-3 border-t border-navy-900/10 pt-5">
            {booth.highlights.map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-navy-900/10 bg-white px-4 py-3.5 shadow-xs"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-sm font-extrabold text-navy-950">{item.label}</h3>
                  {item.tag && (
                    <span className="font-mono-hud text-[11px] font-medium text-navy-700">
                      {item.tag}
                    </span>
                  )}
                </div>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">{item.detail}</p>
              </div>
            ))}
          </div>

          {/* Director's Note */}
          <div className="mt-5 flex items-start gap-3 rounded-xl bg-paper-200 px-4 py-3.5 text-navy-900">
            <Camera className="mt-0.5 h-4 w-4 shrink-0 text-navy-700" />
            <p className="text-xs font-medium leading-relaxed sm:text-sm">
              <span className="mr-1.5 font-bold">스튜디오 안내 한마디:</span>
              {booth.directorNote}
            </p>
          </div>
        </div>

        {/* Bottom Prev/Next Navigation Footer */}
        <div className="flex items-center justify-between border-t border-navy-900/10 bg-white px-5 py-3 sm:px-6">
          <button
            type="button"
            onClick={() => onSelectBooth(prevBooth)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-bold text-navy-900 transition-colors hover:bg-slate-100"
          >
            <ChevronLeft className="h-4 w-4" />
            <span className="hidden sm:inline">{prevBooth.number}. {prevBooth.shortTitle}</span>
            <span className="sm:hidden">이전 부스</span>
          </button>

          <span className="font-mono-hud text-xs font-semibold text-slate-500">
            {currentIdx + 1} / {STUDIO_BOOTHS.length}
          </span>

          <button
            type="button"
            onClick={() => onSelectBooth(nextBooth)}
            className="inline-flex items-center gap-1.5 rounded-lg bg-navy-900 px-3.5 py-1.5 text-xs font-bold text-white transition-colors hover:bg-navy-800"
          >
            <span className="hidden sm:inline">{nextBooth.number}. {nextBooth.shortTitle}</span>
            <span className="sm:hidden">다음 부스</span>
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
