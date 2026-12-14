import React, { useState, useEffect } from 'react';
import { X, Check, ArrowUpRight } from 'lucide-react';
import { STUDIO_BOOTHS, StudioBooth, BoothCategory } from '../data/departmentData';

interface DirectoryModalProps {
  isOpen: boolean;
  visitedIds: string[];
  onClose: () => void;
  onSelectBooth: (booth: StudioBooth) => void;
}

const FILTERS: { id: 'all' | BoothCategory; label: string }[] = [
  { id: 'all', label: '전체 부스 (12)' },
  { id: 'intro', label: '학과 소개·Q&A' },
  { id: 'curriculum', label: '교육과정·트랙' },
  { id: 'achievement', label: '자격증·수상·진로' },
  { id: 'interactive', label: '체험 미션·테스트' },
];

export const DirectoryModal: React.FC<DirectoryModalProps> = ({
  isOpen,
  visitedIds,
  onClose,
  onSelectBooth,
}) => {
  const [filter, setFilter] = useState<'all' | BoothCategory>('all');

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const filtered =
    filter === 'all' ? STUDIO_BOOTHS : STUDIO_BOOTHS.filter((b) => b.category === filter);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/80 p-3 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="directory-title"
      onClick={onClose}
    >
      <div
        className="flex max-h-[88vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-sky-400/35 bg-navy-900 text-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-sky-400/20 px-5 py-4 sm:px-6">
          <div>
            <p className="font-mono-hud text-xs font-bold text-gold-300">
              STUDIO DIRECTORY · {visitedIds.length}/{STUDIO_BOOTHS.length} VISITED
            </p>
            <h2 id="directory-title" className="mt-0.5 font-display text-xl font-extrabold text-white">
              전체 스튜디오 부스 목록
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="목록 닫기"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-sky-400/25 bg-navy-800 text-slate-200 hover:bg-navy-700 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Filter Bar */}
        <div className="flex flex-wrap gap-2 border-b border-sky-400/15 bg-navy-950/50 px-5 py-3 sm:px-6">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilter(f.id)}
              className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
                filter === f.id
                  ? 'bg-sky-400 text-navy-950'
                  : 'border border-sky-400/20 bg-navy-800 text-slate-200 hover:border-sky-400/50'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Grid of Booths */}
        <div className="studio-scroll grid flex-1 gap-3 overflow-y-auto p-5 sm:grid-cols-2 sm:p-6 lg:grid-cols-3">
          {filtered.map((booth) => {
            const visited = visitedIds.includes(booth.id);
            return (
              <button
                key={booth.id}
                type="button"
                onClick={() => {
                  onClose();
                  onSelectBooth(booth);
                }}
                className="group flex flex-col justify-between rounded-xl border border-sky-400/20 bg-navy-800/75 p-4 text-left transition-all hover:border-gold-300 hover:bg-navy-800"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono-hud text-xs font-bold text-sky-300">
                      {booth.number} · {booth.categoryLabel}
                    </span>
                    {visited ? (
                      <span className="inline-flex items-center gap-1 font-mono-hud text-[11px] font-bold text-gold-300">
                        <Check className="h-3.5 w-3.5" />
                        완료
                      </span>
                    ) : (
                      <ArrowUpRight className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
                    )}
                  </div>
                  <h3 className="mt-2 text-base font-extrabold text-white">{booth.shortTitle}</h3>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-300">
                    {booth.subtitle}
                  </p>
                </div>
                <span className="mt-3 font-mono-hud text-[10px] text-slate-400">
                  {booth.pdfPageRef}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
