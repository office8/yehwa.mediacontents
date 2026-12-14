import React from 'react';
import { BoothVisualType } from '../data/departmentData';

interface BoothVisualProps {
  type: BoothVisualType;
}

export const BoothVisual: React.FC<BoothVisualProps> = ({ type }) => {
  switch (type) {
    case 'viewfinder':
      return (
        <div className="relative overflow-hidden rounded-xl border border-[#4A3D33] bg-navy-900 p-5 text-[#FCF9F2]">
          <div className="flex items-center justify-between font-mono-hud text-xs text-[#E69D6C]">
            <span className="flex items-center gap-1.5">
              <span className="inline-block h-2 w-2 rounded-full bg-[#D07A45]" />
              REC · 00:03:00
            </span>
            <span>1/50 · F 2.8 · ISO 100</span>
          </div>
          <div className="relative my-4 flex flex-col items-center justify-center rounded-lg border border-white/15 bg-navy-950/70 px-6 py-8 text-center">
            <span className="absolute left-3 top-3 h-4 w-4 border-l-2 border-t-2 border-gold-300" />
            <span className="absolute right-3 top-3 h-4 w-4 border-r-2 border-t-2 border-gold-300" />
            <span className="absolute bottom-3 left-3 h-4 w-4 border-b-2 border-l-2 border-gold-300" />
            <span className="absolute bottom-3 right-3 h-4 w-4 border-b-2 border-r-2 border-gold-300" />
            <svg viewBox="0 0 120 44" className="mb-3 h-9 w-28 text-[#E69D6C]" fill="none">
              <circle cx="60" cy="22" r="14" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 3" />
              <circle cx="60" cy="22" r="6" stroke="#E8B354" strokeWidth="1.8" />
              <line x1="20" y1="22" x2="40" y2="22" stroke="currentColor" strokeWidth="1.2" />
              <line x1="80" y1="22" x2="100" y2="22" stroke="currentColor" strokeWidth="1.2" />
            </svg>
            <p className="font-editorial text-lg font-bold tracking-tight text-white sm:text-xl">
              “3년 뒤, 여러분은 어떻게 성장할까요?”
            </p>
            <p className="mt-1.5 text-sm text-[#E5D7C4]">
              한 장의 그림, 한 편의 영상, 그리고 여러분만의 이야기.
            </p>
          </div>
          <div className="flex items-center justify-between font-mono-hud text-[11px] text-[#CBBCA6]">
            <span>-3 · -2 · -1 · [ 0 ] · +1 · +2 · +3</span>
            <span>AF-C · EYE TRACKING</span>
          </div>
        </div>
      );

    case 'gate':
      return (
        <div className="grid overflow-hidden rounded-xl border border-[#4A3D33] bg-navy-900 text-[#FCF9F2] sm:grid-cols-2">
          <div className="flex flex-col justify-between p-6">
            <div>
              <p className="font-mono-hud text-xs font-semibold tracking-wider text-gold-300">
                2026 신입생 예비소집
              </p>
              <h4 className="mt-2 font-editorial text-xl font-bold leading-snug text-white">
                예산예화여자고등학교
                <br />
                <span className="text-[#E69D6C]">미디어콘텐츠과</span>
              </h4>
            </div>
            <p className="mt-4 text-sm font-semibold text-gold-300">
              “상상을 콘텐츠로 만드는 곳”
            </p>
          </div>
          <div className="flex items-center justify-center bg-paper-200 p-4 text-navy-900">
            <svg viewBox="0 0 260 140" className="h-32 w-full max-w-[240px]" fill="none">
              <path d="M15 118 L245 118" stroke="#2C241E" strokeWidth="2" />
              <rect x="65" y="42" width="130" height="76" stroke="#54463B" strokeWidth="1.5" fill="#FCF9F2" />
              <line x1="65" y1="62" x2="195" y2="62" stroke="#54463B" strokeWidth="1.2" />
              <line x1="65" y1="84" x2="195" y2="84" stroke="#54463B" strokeWidth="1.2" />
              <rect x="78" y="48" width="14" height="9" fill="#E8B354" fillOpacity="0.45" stroke="#54463B" strokeWidth="1" />
              <rect x="102" y="48" width="14" height="9" fill="#E8B354" fillOpacity="0.45" stroke="#54463B" strokeWidth="1" />
              <rect x="144" y="48" width="14" height="9" fill="#E8B354" fillOpacity="0.45" stroke="#54463B" strokeWidth="1" />
              <rect x="168" y="48" width="14" height="9" fill="#E8B354" fillOpacity="0.45" stroke="#54463B" strokeWidth="1" />
              <rect x="34" y="54" width="22" height="64" fill="#E6D9C5" stroke="#2C241E" strokeWidth="1.8" />
              <rect x="204" y="54" width="22" height="64" fill="#E6D9C5" stroke="#2C241E" strokeWidth="1.8" />
              <rect x="86" y="20" width="88" height="18" rx="3" fill="#2C241E" />
              <text x="130" y="32" textAnchor="middle" fill="#FCF9F2" fontSize="8.5" fontWeight="700">
                예산예화여자고등학교
              </text>
              <circle cx="130" cy="96" r="11" fill="#E8B354" stroke="#2C241E" strokeWidth="1.5" />
              <circle cx="130" cy="96" r="4.5" fill="#2C241E" />
            </svg>
          </div>
        </div>
      );

    case 'pipeline':
      return (
        <div className="rounded-xl border border-[#4A3D33] bg-navy-900 p-5 text-[#FCF9F2]">
          <div className="grid grid-cols-5 gap-2 text-center">
            {['기획', '촬영', '편집', '디자인', '공개'].map((step, i) => (
              <div
                key={step}
                className="flex flex-col items-center rounded-lg border border-white/15 bg-navy-800 px-2 py-3"
              >
                <span className="font-mono-hud text-[11px] font-bold text-gold-300">
                  0{i + 1}
                </span>
                <span className="mt-1 text-sm font-bold text-white">{step}</span>
              </div>
            ))}
          </div>
        </div>
      );

    case 'video':
      return (
        <div className="flex items-center justify-between gap-4 rounded-xl border border-[#4A3D33] bg-navy-900 p-5 text-[#FCF9F2]">
          <div>
            <span className="font-mono-hud text-xs font-bold text-[#E69D6C]">TRACK 01 · VIDEO PRODUCTION</span>
            <p className="mt-1 text-base font-bold text-white">촬영 · 조명 · 컷 편집 · 컬러 그레이딩</p>
            <p className="mt-1 text-xs text-[#D8CBB8]">방송 · 영화 · 광고 · 유튜브 실무 제작</p>
          </div>
          <svg viewBox="0 0 110 70" className="h-16 w-24 shrink-0" fill="none">
            <rect x="8" y="18" width="60" height="38" rx="6" fill="#3B3129" stroke="#E8B354" strokeWidth="2" />
            <circle cx="38" cy="37" r="12" fill="#211B17" stroke="#E8B354" strokeWidth="2" />
            <circle cx="38" cy="37" r="5" fill="#D07A45" />
            <path d="M68 28 L96 18 L96 56 L68 46 Z" fill="#54463B" stroke="#E8B354" strokeWidth="2" />
            <circle cx="22" cy="12" r="6" stroke="#E69D6C" strokeWidth="1.5" />
            <circle cx="50" cy="12" r="6" stroke="#E69D6C" strokeWidth="1.5" />
          </svg>
        </div>
      );

    case 'design':
      return (
        <div className="flex items-center justify-between gap-4 rounded-xl border border-[#4A3D33] bg-navy-900 p-5 text-[#FCF9F2]">
          <div>
            <span className="font-mono-hud text-xs font-bold text-gold-300">TRACK 02 · GRAPHIC DESIGN</span>
            <p className="mt-1 text-base font-bold text-white">포스터 · 광고 · 브랜드 · 캐릭터 디자인</p>
            <p className="mt-1 text-xs text-[#D8CBB8]">아이디어를 시각화하는 창의 아틀리에</p>
          </div>
          <svg viewBox="0 0 110 70" className="h-16 w-24 shrink-0" fill="none">
            <rect x="14" y="12" width="44" height="48" rx="4" fill="#FCF9F2" stroke="#D07A45" strokeWidth="2" />
            <circle cx="36" cy="30" r="10" fill="#D07A45" />
            <rect x="24" y="45" width="24" height="5" rx="2" fill="#2C241E" />
            <path d="M70 52 L92 14 L98 18 L76 56 L68 58 Z" fill="#E8B354" stroke="#211B17" strokeWidth="1.5" />
          </svg>
        </div>
      );

    case 'roadmap':
      return (
        <div className="rounded-xl border border-[#4A3D33] bg-navy-900 p-5 text-[#FCF9F2]">
          <div className="grid grid-cols-3 gap-3">
            {[
              { yr: '1학년', label: '기초 다지기', h: 'mt-6' },
              { yr: '2학년', label: '공모전·자격증', h: 'mt-3' },
              { yr: '3학년', label: '포트폴리오 완성', h: 'mt-0' },
            ].map((item, idx) => (
              <div key={item.yr} className="flex flex-col justify-end">
                <div className={`${item.h} rounded-lg border border-gold-300/35 bg-navy-800 p-3`}>
                  <span className="font-mono-hud text-xs font-bold text-gold-300">0{idx + 1}</span>
                  <p className="mt-0.5 text-sm font-bold text-white">{item.yr}</p>
                  <p className="text-[11px] text-[#E5D7C4]">{item.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      );

    case 'certifications':
      return (
        <div className="grid grid-cols-3 gap-2.5 rounded-xl border border-[#4A3D33] bg-navy-900 p-4 text-center text-[#FCF9F2]">
          {[
            { tag: '국가기술', name: '컴퓨터그래픽스\n운용기능사' },
            { tag: 'KPC 공인', name: 'GTQ\n그래픽기술자격' },
            { tag: '국가공인', name: '멀티미디어\n콘텐츠제작전문가' },
          ].map((cert) => (
            <div
              key={cert.name}
              className="flex flex-col items-center justify-center rounded-lg border border-gold-300/35 bg-paper-100 p-3 text-navy-950"
            >
              <span className="font-mono-hud text-[10px] font-bold text-[#B85928]">{cert.tag}</span>
              <p className="mt-1 whitespace-pre-line text-xs font-extrabold leading-tight">{cert.name}</p>
            </div>
          ))}
        </div>
      );

    case 'awards':
      return (
        <div className="grid grid-cols-2 gap-2.5 rounded-xl border border-gold-300/30 bg-navy-900 p-4 text-[#FCF9F2] sm:grid-cols-4">
          {[
            { name: '전국기능경기대회', prize: '은·동메달' },
            { name: '청소년광고대회', prize: '특선 2팀' },
            { name: '충남청소년단편영화제', prize: '은상' },
            { name: '채움119 UCC 대회', prize: '동상' },
          ].map((award) => (
            <div
              key={award.name}
              className="flex flex-col items-center rounded-lg border border-gold-300/25 bg-navy-800 p-3 text-center"
            >
              <svg viewBox="0 0 36 36" className="mb-1.5 h-7 w-7 text-gold-300" fill="none">
                <path
                  d="M11 6 H25 V15 C25 19.4 21.8 23 18 23 C14.2 23 11 19.4 11 15 V6 Z"
                  fill="currentColor"
                  fillOpacity="0.2"
                  stroke="currentColor"
                  strokeWidth="1.8"
                />
                <path d="M18 23 V28 M13 28 H23" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
              <span className="text-[11px] font-semibold text-[#E5D7C4]">{award.name}</span>
              <span className="mt-0.5 text-xs font-extrabold text-gold-300">{award.prize}</span>
            </div>
          ))}
        </div>
      );

    case 'careers':
      return (
        <div className="rounded-xl border border-[#4A3D33] bg-navy-900 p-4 text-[#FCF9F2]">
          <p className="font-mono-hud text-xs text-[#E69D6C]">CAREER COMPASS · 6 PATHWAYS</p>
          <p className="mt-1 text-sm font-bold text-white">
            “좋아하는 것을 잘하는 일로, 잘하는 일을 직업으로”
          </p>
          <div className="mt-3 grid grid-cols-3 gap-2 text-center text-xs font-semibold">
            {['영상 편집자', '크리에이터', '그래픽 디자이너', '광고 디자이너', '방송·광고 현장', '관련 학과 진학'].map(
              (job) => (
                <div key={job} className="rounded-md border border-white/15 bg-navy-800 px-2 py-2 text-[#FCF9F2]">
                  {job}
                </div>
              )
            )}
          </div>
        </div>
      );

    case 'welcome':
      return (
        <div className="rounded-xl border border-gold-300/40 bg-navy-900 p-6 text-center text-[#FCF9F2]">
          <p className="font-mono-hud text-xs tracking-widest text-gold-300">SCENE #2026 · ACTION</p>
          <h4 className="mt-2 font-editorial text-2xl font-bold tracking-tight text-white">
            “다음 장면은, 여러분 차례.”
          </h4>
          <p className="mt-1.5 text-sm text-[#E5D7C4]">
            예산예화여자고등학교 미디어콘텐츠과에 오신 것을 환영합니다
          </p>
        </div>
      );

    default:
      return null;
  }
};
