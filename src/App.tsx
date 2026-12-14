/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useCallback } from 'react';
import { STUDIO_BOOTHS, StudioBooth } from './data/departmentData';
import { TopBar } from './components/TopBar';
import { StudioMap } from './components/StudioMap';
import { BoothModal } from './components/BoothModal';
import { DirectoryModal } from './components/DirectoryModal';
import { DepartmentOverview } from './components/DepartmentOverview';

const STORAGE_KEYS = {
  visited: 'yehwa_mc_visited_v1',
  missionDone: 'yehwa_mc_mission_done_v1',
  aptitude: 'yehwa_mc_aptitude_v1',
};

export default function App() {
  const [visitedIds, setVisitedIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.visited);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [missionDone, setMissionDone] = useState<boolean>(() => {
    try {
      return localStorage.getItem(STORAGE_KEYS.missionDone) === 'true';
    } catch {
      return false;
    }
  });

  const [aptitudeResult, setAptitudeResult] = useState<'video' | 'design' | 'hybrid' | null>(() => {
    try {
      const val = localStorage.getItem(STORAGE_KEYS.aptitude);
      if (val === 'video' || val === 'design' || val === 'hybrid') return val;
      return null;
    } catch {
      return null;
    }
  });

  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [activeBooth, setActiveBooth] = useState<StudioBooth | null>(null);
  const [directoryOpen, setDirectoryOpen] = useState<boolean>(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.visited, JSON.stringify(visitedIds));
    } catch {
      // ignore storage quota errors
    }
  }, [visitedIds]);

  const markVisited = useCallback((boothId: string) => {
    setVisitedIds((prev) => (prev.includes(boothId) ? prev : [...prev, boothId]));
  }, []);

  const handleOpenBooth = useCallback(
    (booth: StudioBooth) => {
      setActiveBooth(booth);
      markVisited(booth.id);
    },
    [markVisited]
  );

  const handleSelectBoothId = useCallback(
    (id: string) => {
      const found = STUDIO_BOOTHS.find((b) => b.id === id);
      if (found) handleOpenBooth(found);
    },
    [handleOpenBooth]
  );

  const handleCompleteMission = useCallback(() => {
    setMissionDone(true);
    markVisited('pipeline-mission');
    try {
      localStorage.setItem(STORAGE_KEYS.missionDone, 'true');
    } catch {
      // ignore
    }
  }, [markVisited]);

  const handleSaveAptitude = useCallback(
    (result: 'video' | 'design' | 'hybrid') => {
      setAptitudeResult(result);
      markVisited('aptitude-quiz');
      try {
        localStorage.setItem(STORAGE_KEYS.aptitude, result);
      } catch {
        // ignore
      }
    },
    [markVisited]
  );

  const handleResetProgress = useCallback(() => {
    setVisitedIds([]);
    setMissionDone(false);
    setAptitudeResult(null);
    try {
      localStorage.removeItem(STORAGE_KEYS.visited);
      localStorage.removeItem(STORAGE_KEYS.missionDone);
      localStorage.removeItem(STORAGE_KEYS.aptitude);
    } catch {
      // ignore
    }
  }, []);

  const handleScrollToMap = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="min-h-screen bg-[#F5EFE4] text-navy-950">
      <TopBar
        visitedCount={visitedIds.length}
        totalBooths={STUDIO_BOOTHS.length}
        soundEnabled={soundEnabled}
        onToggleSound={() => setSoundEnabled((s) => !s)}
        onSelectBoothId={handleSelectBoothId}
        onOpenDirectory={() => setDirectoryOpen(true)}
        onResetScrollToMap={handleScrollToMap}
      />

      <main>
        <StudioMap
          visitedIds={visitedIds}
          missionDone={missionDone}
          aptitudeDone={aptitudeResult !== null}
          soundEnabled={soundEnabled}
          activeBoothId={activeBooth?.id ?? null}
          onOpenBooth={handleOpenBooth}
          onResetProgress={handleResetProgress}
        />

        <DepartmentOverview onSelectBooth={handleOpenBooth} />
      </main>

      <footer className="border-t border-[#DFD4C2] bg-[#EDE5D5] py-7 text-center text-xs text-navy-700">
        <p className="font-bold text-navy-950">
          예산예화여자고등학교 미디어콘텐츠과 · 2026 신입생 예비소집
        </p>
        <p className="mt-1">상상을 콘텐츠로 만드는 곳 — 다음 장면은, 여러분 차례.</p>
      </footer>

      <BoothModal
        booth={activeBooth}
        visitedIds={visitedIds}
        missionDone={missionDone}
        aptitudeResult={aptitudeResult}
        soundEnabled={soundEnabled}
        onClose={() => setActiveBooth(null)}
        onSelectBooth={handleOpenBooth}
        onCompleteMission={handleCompleteMission}
        onSaveAptitude={handleSaveAptitude}
      />

      <DirectoryModal
        isOpen={directoryOpen}
        visitedIds={visitedIds}
        onClose={() => setDirectoryOpen(false)}
        onSelectBooth={handleOpenBooth}
      />
    </div>
  );
}
