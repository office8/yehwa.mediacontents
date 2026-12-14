import React from 'react';
import { Volume2, VolumeX, LayoutGrid } from 'lucide-react';

interface TopBarProps {
  visitedCount: number;
  totalBooths: number;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onSelectBoothId: (id: string) => void;
  onOpenDirectory: () => void;
  onResetScrollToMap: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  visitedCount,
  totalBooths,
  soundEnabled,
  onToggleSound,
  onSelectBoothId,
  onOpenDirectory,
  onResetScrollToMap,
}) => {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#E2D6C3] bg-[#FAF6EE]/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-6 px-4 sm:px-8 lg:gap-10">
        {/* Zone 1: Clean single-line brand wordmark */}
        <button
          type="button"
          onClick={onResetScrollToMap}
          className="flex shrink-0 items-center gap-3 text-left transition-opacity hover:opacity-80 focus:outline-none"
        >
          <span
            aria-hidden="true"
            className="inline-flex h-6 w-6 items-center justify-center rounded border border-[#C86D3B]/50 bg-[#F3E8D9] font-mono-hud text-[10px] font-bold tracking-tighter text-[#B85928]"
          >
            REC
          </span>
          <span className="whitespace-nowrap font-display text-[15px] font-bold tracking-tight text-navy-950 sm:text-base">
            예산예화여고 미디어콘텐츠과
          </span>
        </button>

        {/* Zone 2: Minimal 4-link navigation */}
        <nav
          aria-label="주요 메뉴"
          className="hidden items-center gap-7 lg:flex xl:gap-9"
        >
          <button
            type="button"
            onClick={onResetScrollToMap}
            className="whitespace-nowrap shrink-0 text-[13px] font-semibold tracking-wide text-navy-700 transition-colors hover:text-navy-950"
          >
            스튜디오 맵
          </button>
          <button
            type="button"
            onClick={() => onSelectBoothId('pipeline-mission')}
            className="whitespace-nowrap shrink-0 text-[13px] font-semibold tracking-wide text-navy-700 transition-colors hover:text-[#B85928]"
          >
            5단계 제작 미션
          </button>
          <button
            type="button"
            onClick={() => onSelectBoothId('aptitude-quiz')}
            className="whitespace-nowrap shrink-0 text-[13px] font-semibold tracking-wide text-navy-700 transition-colors hover:text-[#B85928]"
          >
            크리에이터 성향
          </button>
          <button
            type="button"
            onClick={() => onSelectBoothId('orientation')}
            className="whitespace-nowrap shrink-0 text-[13px] font-semibold tracking-wide text-navy-700 transition-colors hover:text-navy-950"
          >
            예비소집 안내
          </button>
        </nav>

        {/* Zone 3: Sound toggle + crisp warm espresso primary CTA */}
        <div className="flex shrink-0 items-center gap-2.5">
          <button
            type="button"
            onClick={onToggleSound}
            aria-label={soundEnabled ? '효과음 끄기' : '효과음 켜기'}
            title={soundEnabled ? '효과음 끄기' : '효과음 켜기'}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#DDD0BC] bg-white/80 text-navy-700 transition-colors hover:border-navy-700 hover:text-navy-950"
          >
            {soundEnabled ? (
              <Volume2 className="h-4 w-4 text-[#C86D3B]" />
            ) : (
              <VolumeX className="h-4 w-4 text-[#9B8C7B]" />
            )}
          </button>

          <button
            type="button"
            onClick={onOpenDirectory}
            className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-navy-950 px-3.5 py-2 text-xs font-bold text-[#FAF6EE] transition-colors hover:bg-[#C86D3B] sm:text-[13px]"
          >
            <LayoutGrid className="h-3.5 w-3.5 shrink-0" />
            <span>전체 부스</span>
            <span className="font-mono-hud text-[11px] font-bold text-gold-300">
              {visitedCount}/{totalBooths}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
};
