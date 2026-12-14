import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  PIPELINE_STEPS,
  CORE_TRACKS,
  ROADMAP_YEARS,
  CERTIFICATIONS,
  AWARDS,
  CAREERS,
  STUDIO_BOOTHS,
  StudioBooth,
} from '../data/departmentData';

interface DepartmentOverviewProps {
  onSelectBooth: (booth: StudioBooth) => void;
}

export const DepartmentOverview: React.FC<DepartmentOverviewProps> = ({ onSelectBooth }) => {
  const openById = (id: string) => {
    const found = STUDIO_BOOTHS.find((b) => b.id === id);
    if (found) onSelectBooth(found);
  };

  return (
    <section className="mx-auto w-full max-w-[1440px] px-4 pb-20 pt-8 sm:px-8">
      {/* Editorial Section Divider */}
      <div className="flex flex-col justify-between gap-4 border-t border-[#DFD4C2] pt-12 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono-hud text-xs font-bold tracking-wider text-[#B85928]">
            DEPARTMENT MONOGRAPH · 01 — 06
          </p>
          <h2 className="mt-2 font-editorial text-2xl font-bold tracking-tight text-navy-950 sm:text-3xl">
            한눈에 보는 미디어콘텐츠과 커리큘럼
          </h2>
        </div>
        <button
          type="button"
          onClick={() => openById('welcome-closing')}
          className="inline-flex items-center gap-1.5 self-start text-xs font-bold text-[#B85928] transition-colors hover:text-navy-950 sm:self-auto"
        >
          신입생 Q&amp;A 바로가기
          <ArrowUpRight className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* 1. Warm Paper Editorial Spread: 5-Step Pipeline */}
      <div className="mt-8 rounded-2xl border border-[#DDD0BC] bg-paper-100 p-6 text-navy-950 shadow-[0_12px_32px_rgba(65,50,36,0.06)] sm:p-8">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#E7DCC9] pb-5">
          <div>
            <span className="font-mono-hud text-[11px] font-bold tracking-wider text-[#B85928]">
              01 · PRODUCTION PIPELINE
            </span>
            <h3 className="mt-1 font-editorial text-xl font-bold text-navy-950 sm:text-2xl">
              기획부터 공개까지, 전 과정을 직접 경험합니다
            </h3>
          </div>
          <button
            type="button"
            onClick={() => openById('pipeline-mission')}
            className="inline-flex items-center gap-1.5 rounded-lg bg-navy-950 px-4 py-2 text-xs font-bold text-[#FAF6EE] transition-colors hover:bg-[#C86D3B]"
          >
            5단계 미션 체험하기
            <ArrowUpRight className="h-3.5 w-3.5 text-gold-300" />
          </button>
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {PIPELINE_STEPS.map((st, idx) => (
            <div
              key={st.step}
              className={`flex flex-col justify-between ${
                idx < PIPELINE_STEPS.length - 1 ? 'lg:border-r lg:border-[#E7DCC9] lg:pr-5' : ''
              }`}
            >
              <div>
                <span className="font-mono-hud text-xs font-bold text-[#B85928]">
                  {st.step} · {st.eng}
                </span>
                <h4 className="mt-1.5 text-lg font-extrabold text-navy-950">{st.name}</h4>
                <p className="mt-1.5 text-xs leading-relaxed text-navy-700">{st.desc}</p>
              </div>
              <p className="mt-3 font-mono-hud text-[10px] text-[#8E7D6B]">{st.tools}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 2. Asymmetric Split: Core Tracks & 3-Year Growth Ladder */}
      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        {/* Two Core Tracks (Warm Espresso Card) */}
        <div className="flex flex-col justify-between rounded-2xl border border-[#4A3D33] bg-navy-900 p-6 text-[#FCF9F2] shadow-lg sm:p-7 lg:col-span-5">
          <div>
            <span className="font-mono-hud text-[11px] font-bold tracking-wider text-gold-300">
              02 · TWO CORE TRACKS
            </span>
            <h3 className="mt-1.5 font-editorial text-xl font-bold text-[#FCF9F2]">
              영상과 디자인을 잇는 크리에이터
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#D8CBB8]">
              두 분야를 함께 배우기 때문에 여러 영역을 연결할 줄 아는 실무 인재로 성장합니다.
            </p>
          </div>

          <div className="mt-6 divide-y divide-white/10">
            {CORE_TRACKS.map((tr) => (
              <button
                key={tr.num}
                type="button"
                onClick={() => openById(tr.num === '01' ? 'video-studio' : 'design-atelier')}
                className="group flex w-full items-start justify-between gap-4 py-4 text-left transition-colors first:pt-0 last:pb-0"
              >
                <div>
                  <span className="font-mono-hud text-xs font-bold text-gold-300">
                    TRACK {tr.num}
                  </span>
                  <h4 className="mt-0.5 text-base font-extrabold text-[#FCF9F2] group-hover:text-gold-300">
                    {tr.title}
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed text-[#D8CBB8]">{tr.lead}</p>
                </div>
                <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-[#B3A390] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold-300" />
              </button>
            ))}
          </div>
        </div>

        {/* 3-Year Growth Roadmap (Warm Ivory Card) */}
        <div className="flex flex-col justify-between rounded-2xl border border-[#DDD0BC] bg-paper-100 p-6 text-navy-950 shadow-[0_12px_32px_rgba(65,50,36,0.06)] sm:p-7 lg:col-span-7">
          <div className="flex items-start justify-between gap-4">
            <div>
              <span className="font-mono-hud text-[11px] font-bold tracking-wider text-[#B85928]">
                03 · 3-YEAR ROADMAP
              </span>
              <h3 className="mt-1.5 font-editorial text-xl font-bold text-navy-950">
                기초부터 완성까지, 3년의 성장 사다리
              </h3>
            </div>
            <button
              type="button"
              onClick={() => openById('roadmap')}
              className="text-xs font-bold text-[#B85928] hover:text-navy-950"
            >
              상세 보기
            </button>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {ROADMAP_YEARS.map((yr) => (
              <div
                key={yr.year}
                className="flex flex-col justify-between rounded-xl border border-[#E7DCC9] bg-white p-4"
              >
                <div>
                  <span className="font-mono-hud text-xs font-bold text-[#B85928]">
                    {yr.year} · {yr.grade}
                  </span>
                  <h4 className="mt-1 text-base font-extrabold text-navy-950">{yr.title}</h4>
                  <ul className="mt-3 space-y-1.5 text-xs text-navy-700">
                    {yr.items.map((it) => (
                      <li key={it}>· {it}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 3. Credentials, Awards & Careers Editorial Trio */}
      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        {/* Certifications */}
        <div className="rounded-2xl border border-[#DDD0BC] bg-paper-100 p-6 text-navy-950 shadow-sm">
          <div className="flex items-center justify-between border-b border-[#E7DCC9] pb-3.5">
            <div>
              <span className="font-mono-hud text-[10px] font-bold text-[#B85928]">04 · LICENSE</span>
              <h3 className="mt-0.5 text-base font-extrabold text-navy-950">취득 가능 국가기술자격증</h3>
            </div>
            <button
              type="button"
              onClick={() => openById('certifications')}
              className="text-xs font-bold text-navy-700 hover:text-navy-950"
            >
              상세
            </button>
          </div>
          <div className="mt-4 divide-y divide-[#E7DCC9]">
            {CERTIFICATIONS.map((c) => (
              <div key={c.code} className="py-3 first:pt-0 last:pb-0">
                <p className="text-sm font-bold text-navy-950">{c.name}</p>
                <p className="mt-1 text-xs leading-relaxed text-navy-700">{c.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Awards (Warm Espresso Contrast) */}
        <div className="rounded-2xl border border-[#4A3D33] bg-navy-900 p-6 text-[#FCF9F2] shadow-lg">
          <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
            <div>
              <span className="font-mono-hud text-[10px] font-bold text-gold-300">05 · HONORS</span>
              <h3 className="mt-0.5 text-base font-extrabold text-[#FCF9F2]">선배들의 공모전 · 대회 수상</h3>
            </div>
            <button
              type="button"
              onClick={() => openById('awards')}
              className="text-xs font-semibold text-[#D8CBB8] hover:text-white"
            >
              상세
            </button>
          </div>
          <div className="mt-4 divide-y divide-white/10">
            {AWARDS.map((a) => (
              <div
                key={a.num}
                className="flex items-baseline justify-between gap-2 py-3 first:pt-0 last:pb-0"
              >
                <span className="text-sm font-semibold text-[#FCF9F2]">
                  <span className="mr-2 font-mono-hud text-xs text-[#E69D6C]">{a.num}</span>
                  {a.title}
                </span>
                <span className="shrink-0 text-sm font-extrabold text-gold-300">{a.prize}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Careers + Aptitude CTA */}
        <div className="flex flex-col justify-between rounded-2xl border border-[#DDD0BC] bg-paper-100 p-6 text-navy-950 shadow-sm">
          <div>
            <div className="flex items-center justify-between border-b border-[#E7DCC9] pb-3.5">
              <div>
                <span className="font-mono-hud text-[10px] font-bold text-[#B85928]">06 · CAREERS</span>
                <h3 className="mt-0.5 text-base font-extrabold text-navy-950">졸업 후 진로 방향</h3>
              </div>
              <button
                type="button"
                onClick={() => openById('careers')}
                className="text-xs font-bold text-navy-700 hover:text-navy-950"
              >
                상세
              </button>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5">
              {CAREERS.map((job) => (
                <div key={job.num} className="text-xs font-bold text-navy-950">
                  <span className="mr-1.5 font-mono-hud text-[11px] text-[#B85928]">{job.num}</span>
                  {job.title}
                </div>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => openById('aptitude-quiz')}
            className="mt-6 flex w-full items-center justify-between rounded-xl bg-navy-950 px-4 py-3 text-xs font-bold text-[#FAF6EE] transition-colors hover:bg-[#C86D3B]"
          >
            <span>나에게 맞는 추천 진로 테스트하기</span>
            <ArrowUpRight className="h-4 w-4 text-gold-300" />
          </button>
        </div>
      </div>
    </section>
  );
};
