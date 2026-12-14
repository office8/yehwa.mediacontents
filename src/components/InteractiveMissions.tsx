import React, { useState } from 'react';
import { CheckCircle2, RotateCcw, Sparkles, ArrowRight, Film, Palette, Layers } from 'lucide-react';
import {
  PIPELINE_MISSIONS,
  APTITUDE_QUESTIONS,
  APTITUDE_RESULTS,
} from '../data/departmentData';
import { playStampChime, playShutterSound } from '../utils/studioAudio';

interface MissionProps {
  completed: boolean;
  soundEnabled: boolean;
  onComplete: () => void;
}

export const PipelineMissionChallenge: React.FC<MissionProps> = ({
  completed,
  soundEnabled,
  onComplete,
}) => {
  const [stageIndex, setStageIndex] = useState(0);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [finished, setFinished] = useState(completed);

  const currentStage = PIPELINE_MISSIONS[stageIndex];
  const selectedOption = selectedIdx !== null ? currentStage.options[selectedIdx] : null;

  const handleSelect = (idx: number) => {
    setSelectedIdx(idx);
    const opt = currentStage.options[idx];
    if (opt.isCorrect) {
      playShutterSound(soundEnabled);
    }
  };

  const handleNext = () => {
    if (stageIndex < PIPELINE_MISSIONS.length - 1) {
      setStageIndex((prev) => prev + 1);
      setSelectedIdx(null);
    } else {
      setFinished(true);
      playStampChime(soundEnabled);
      onComplete();
    }
  };

  const handleRestart = () => {
    setStageIndex(0);
    setSelectedIdx(null);
    setFinished(false);
  };

  if (finished) {
    return (
      <div className="rounded-xl border border-gold-300/40 bg-navy-900 p-6 text-center text-white">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-gold-300/20 text-gold-300">
          <Sparkles className="h-6 w-6" />
        </div>
        <p className="mt-3 font-mono-hud text-xs font-bold tracking-wider text-gold-300">
          MISSION COMPLETE · 5/5 STAGES
        </p>
        <h4 className="mt-1 text-xl font-extrabold text-white">
          예비 미디어 디렉터 인증을 획득했습니다!
        </h4>
        <p className="mt-2 text-sm text-slate-200">
          기획 → 촬영 → 편집 → 디자인 → 공개까지, 예산예화여고 미디어콘텐츠과의 5단계 제작 과정을 모두 체험했습니다.
        </p>
        <button
          type="button"
          onClick={handleRestart}
          className="mt-5 inline-flex items-center gap-2 rounded-lg border border-sky-400/35 bg-navy-800 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-navy-700"
        >
          <RotateCcw className="h-4 w-4" />
          다시 도전하기
        </button>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-navy-800/15 bg-white p-5 shadow-sm">
      {/* Step bar */}
      <div className="flex items-center justify-between gap-2 border-b border-slate-200 pb-3">
        <div className="flex items-center gap-1.5">
          {PIPELINE_MISSIONS.map((m, idx) => (
            <span
              key={m.stageNum}
              className={`inline-flex items-center rounded px-2 py-0.5 font-mono-hud text-xs font-bold ${
                idx === stageIndex
                  ? 'bg-navy-900 text-gold-300'
                  : idx < stageIndex
                    ? 'bg-sky-100 text-navy-900'
                    : 'bg-slate-100 text-slate-400'
              }`}
            >
              {m.stageNum} {m.stageName}
            </span>
          ))}
        </div>
        <span className="font-mono-hud text-xs font-semibold text-navy-700">
          {stageIndex + 1} / {PIPELINE_MISSIONS.length}
        </span>
      </div>

      {/* Scenario & Question */}
      <div className="mt-4">
        <p className="text-xs font-semibold text-navy-700">{currentStage.scenario}</p>
        <h4 className="mt-1 text-base font-extrabold text-navy-950">{currentStage.question}</h4>
      </div>

      {/* Options */}
      <div className="mt-4 space-y-2.5">
        {currentStage.options.map((opt, idx) => {
          const isPicked = selectedIdx === idx;
          let styleClass =
            'border-slate-200 bg-slate-50 text-navy-900 hover:border-sky-400 hover:bg-sky-50/50';
          if (isPicked) {
            styleClass = opt.isCorrect
              ? 'border-emerald-600 bg-emerald-50 text-emerald-950'
              : 'border-rose-500 bg-rose-50 text-rose-950';
          }
          return (
            <button
              key={opt.label}
              type="button"
              onClick={() => handleSelect(idx)}
              className={`w-full rounded-lg border px-4 py-3 text-left text-sm font-medium transition-colors ${styleClass}`}
            >
              {opt.label}
            </button>
          );
        })}
      </div>

      {/* Feedback & Next */}
      {selectedOption && (
        <div
          className={`mt-4 flex flex-col justify-between gap-3 rounded-lg p-3.5 text-sm sm:flex-row sm:items-center ${
            selectedOption.isCorrect
              ? 'bg-emerald-900 text-white'
              : 'bg-rose-900 text-white'
          }`}
        >
          <p className="font-medium leading-snug">{selectedOption.feedback}</p>
          {selectedOption.isCorrect && (
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-md bg-gold-300 px-3.5 py-2 text-xs font-extrabold text-navy-950 transition-colors hover:bg-white"
            >
              {stageIndex < PIPELINE_MISSIONS.length - 1 ? '다음 단계' : '완료 인증받기'}
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      )}
    </div>
  );
};

interface AptitudeProps {
  savedResult: 'video' | 'design' | 'hybrid' | null;
  soundEnabled: boolean;
  onSaveResult: (result: 'video' | 'design' | 'hybrid') => void;
  onNavigateBooth: (boothId: string) => void;
}

export const AptitudeQuiz: React.FC<AptitudeProps> = ({
  savedResult,
  soundEnabled,
  onSaveResult,
  onNavigateBooth,
}) => {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<('video' | 'design' | 'hybrid')[]>([]);
  const [resultType, setResultType] = useState<'video' | 'design' | 'hybrid' | null>(savedResult);

  const handleAnswer = (track: 'video' | 'design' | 'hybrid') => {
    playShutterSound(soundEnabled);
    const nextAnswers = [...answers, track];
    if (step < APTITUDE_QUESTIONS.length - 1) {
      setAnswers(nextAnswers);
      setStep((s) => s + 1);
    } else {
      const counts = { video: 0, design: 0, hybrid: 0 };
      nextAnswers.forEach((t) => {
        counts[t] += 1;
      });
      let best: 'video' | 'design' | 'hybrid' = 'hybrid';
      if (counts.video > counts.design && counts.video >= counts.hybrid) best = 'video';
      else if (counts.design > counts.video && counts.design >= counts.hybrid) best = 'design';
      setResultType(best);
      playStampChime(soundEnabled);
      onSaveResult(best);
    }
  };

  const handleRestart = () => {
    setStep(0);
    setAnswers([]);
    setResultType(null);
  };

  if (resultType) {
    const res = APTITUDE_RESULTS[resultType];
    const IconComp = resultType === 'video' ? Film : resultType === 'design' ? Palette : Layers;

    return (
      <div className="rounded-xl border border-sky-400/30 bg-navy-900 p-6 text-white">
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="font-mono-hud text-xs font-bold text-gold-300">{res.badge}</span>
            <h4 className="mt-1 text-xl font-extrabold text-white">{res.headline}</h4>
          </div>
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-sky-400/30 bg-navy-800 text-sky-300">
            <IconComp className="h-5 w-5" />
          </div>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-slate-200">{res.description}</p>

        <div className="mt-4 grid gap-2.5 rounded-lg border border-sky-400/20 bg-navy-950/70 p-4 text-xs sm:grid-cols-3">
          <div>
            <span className="block font-mono-hud text-sky-300">추천 교육과정</span>
            <span className="mt-1 block font-bold text-white">{res.recommendedTrack}</span>
          </div>
          <div>
            <span className="block font-mono-hud text-gold-300">추천 자격증</span>
            <span className="mt-1 block font-bold text-white">{res.recommendedCert}</span>
          </div>
          <div>
            <span className="block font-mono-hud text-sky-300">추천 진로</span>
            <span className="mt-1 block font-bold text-white">{res.recommendedCareer}</span>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() =>
              onNavigateBooth(resultType === 'design' ? 'design-atelier' : 'video-studio')
            }
            className="inline-flex items-center gap-1.5 rounded-lg bg-sky-400 px-3.5 py-2 text-xs font-extrabold text-navy-950 transition-colors hover:bg-sky-300"
          >
            <CheckCircle2 className="h-3.5 w-3.5" />
            추천 전공 부스 살펴보기
          </button>
          <button
            type="button"
            onClick={handleRestart}
            className="inline-flex items-center gap-1.5 rounded-lg border border-sky-400/30 bg-navy-800 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-navy-700"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            테스트 다시 하기
          </button>
        </div>
      </div>
    );
  }

  const currentQ = APTITUDE_QUESTIONS[step];

  return (
    <div className="rounded-xl border border-navy-800/15 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between border-b border-slate-200 pb-3">
        <span className="font-mono-hud text-xs font-bold text-navy-700">
          CREATOR APTITUDE · Q{step + 1}
        </span>
        <span className="font-mono-hud text-xs font-semibold text-slate-500">
          {step + 1} / {APTITUDE_QUESTIONS.length}
        </span>
      </div>

      <h4 className="mt-4 text-base font-extrabold text-navy-950">{currentQ.question}</h4>

      <div className="mt-4 space-y-2.5">
        {currentQ.options.map((opt) => (
          <button
            key={opt.text}
            type="button"
            onClick={() => handleAnswer(opt.track)}
            className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-left text-sm font-medium text-navy-900 transition-colors hover:border-sky-400 hover:bg-sky-50"
          >
            {opt.text}
          </button>
        ))}
      </div>
    </div>
  );
};
