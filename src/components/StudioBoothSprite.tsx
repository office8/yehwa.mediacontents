import React from 'react';

interface FemaleSpriteProps {
  facing: 'down' | 'up' | 'left' | 'right';
}

export const FemaleCreatorSprite: React.FC<FemaleSpriteProps> = ({ facing }) => {
  const flipX = facing === 'left' ? -1 : 1;

  const beamRotation =
    facing === 'up' ? 0 : facing === 'right' ? 90 : facing === 'down' ? 180 : 270;

  return (
    <div className="relative flex items-center justify-center">
      {/* Subtle warm golden directional viewfinder cone */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-16 w-16 transition-transform duration-150"
        style={{ transform: `rotate(${beamRotation}deg)` }}
      >
        <svg viewBox="0 0 64 64" className="h-full w-full" fill="none">
          <path d="M32 28 L16 2 L48 2 Z" fill="url(#warmConeGrad)" opacity="0.5" />
          <defs>
            <linearGradient id="warmConeGrad" x1="32" y1="28" x2="32" y2="2" gradientUnits="userSpaceOnUse">
              <stop stopColor="#E8B354" stopOpacity="0.6" />
              <stop offset="1" stopColor="#E8B354" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Female Student Creator Token */}
      <div className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#D07A45] bg-[#2C241E] shadow-[0_6px_18px_rgba(33,27,23,0.32)] md:h-11 md:w-11">
        <svg
          viewBox="0 0 40 40"
          className="h-8 w-8 md:h-9 md:w-9"
          fill="none"
          style={{ transform: `scaleX(${flipX})` }}
        >
          {/* Warm chestnut-brown ponytail & hair */}
          <path
            d="M11 16 C10 10, 14 6, 20 6 C26 6, 30 10, 29 16 L31 24 C29 25, 27 24, 27 21 L13 21 C13 24, 11 25, 9 24 Z"
            fill="#3C291E"
          />
          <path d="M27 11 C31 11, 33 15, 31 19 C29 17, 28 14, 27 11 Z" fill="#2B1C14" />
          <rect x="24.5" y="10" width="3.5" height="2" rx="1" fill="#E8B354" />

          {/* Warm navy-espresso uniform vest + cream collar */}
          <path
            d="M12 34 C12 27, 15 24, 20 24 C25 24, 28 27, 28 34 Z"
            fill="#3B3129"
            stroke="#E8B354"
            strokeWidth="1"
          />
          <path d="M16 24 L20 28 L24 24 Z" fill="#FCF9F2" />
          <path d="M19 26.5 L21 26.5 L20.5 30 L19.5 30 Z" fill="#D07A45" />

          {/* Face */}
          <circle cx="20" cy="16" r="6.8" fill="#FDE5D4" />
          <path
            d="M13.2 15.5 C13.5 11, 17 9, 20.5 9.2 C24 9.4, 26.8 11.5, 26.8 15.5 C24.5 13.5, 22.5 12.8, 20 13.4 C17.5 12.8, 15.2 13.8, 13.2 15.5 Z"
            fill="#3C291E"
          />
          <circle cx="17.6" cy="16.8" r="1.05" fill="#211B17" />
          <circle cx="22.4" cy="16.8" r="1.05" fill="#211B17" />
          <circle cx="15.8" cy="18.2" r="1.15" fill="#E58B7B" fillOpacity="0.55" />
          <circle cx="24.2" cy="18.2" r="1.15" fill="#E58B7B" fillOpacity="0.55" />
          <path d="M18.8 19.2 Q20 20.2 21.2 19.2" stroke="#B86B61" strokeWidth="1" strokeLinecap="round" />

          {/* Camera strap & DSLR */}
          <line x1="15" y1="25" x2="25" y2="31" stroke="#E8B354" strokeWidth="1.2" />
          <rect x="15.5" y="28.5" width="9" height="5.5" rx="1.2" fill="#211B17" stroke="#E8B354" strokeWidth="1" />
          <circle cx="20" cy="31.2" r="1.6" fill="#E69D6C" />
        </svg>
      </div>
    </div>
  );
};

interface MediaIconProps {
  boothId: string;
  tone?: 'ivory' | 'dark';
}

export const MediaBoothArtwork: React.FC<MediaIconProps> = ({ boothId, tone = 'dark' }) => {
  const strokeMain = tone === 'ivory' ? '#211B17' : '#FCF9F2';
  const strokeAccent = tone === 'ivory' ? '#B85928' : '#E69D6C';
  const gold = tone === 'ivory' ? '#B87B1E' : '#E8B354';

  switch (boothId) {
    case 'viewfinder':
      return (
        <svg viewBox="0 0 36 28" className="h-5 w-7 md:h-6 md:w-8" fill="none">
          <path d="M4 9 V5 H9 M27 5 H32 V9 M4 19 V23 H9 M27 23 H32 V19" stroke={strokeAccent} strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="18" cy="14" r="6" stroke={strokeMain} strokeWidth="1.6" />
          <circle cx="18" cy="14" r="2.4" fill={gold} />
        </svg>
      );
    case 'orientation':
      return (
        <svg viewBox="0 0 36 28" className="h-5 w-7 md:h-6 md:w-8" fill="none">
          <path d="M4 24 H32" stroke={strokeMain} strokeWidth="1.6" strokeLinecap="round" />
          <rect x="7" y="10" width="5" height="14" rx="1" fill={strokeAccent} fillOpacity="0.85" />
          <rect x="24" y="10" width="5" height="14" rx="1" fill={strokeAccent} fillOpacity="0.85" />
          <path d="M12 13 Q18 7 24 13" stroke={gold} strokeWidth="2" />
          <rect x="14" y="14" width="8" height="10" rx="1" stroke={strokeMain} strokeWidth="1.4" />
        </svg>
      );
    case 'pipeline':
      return (
        <svg viewBox="0 0 36 28" className="h-5 w-7 md:h-6 md:w-8" fill="none">
          <rect x="3" y="6" width="30" height="16" rx="2.5" stroke={strokeAccent} strokeWidth="1.6" />
          <line x1="3" y1="10" x2="33" y2="10" stroke={strokeAccent} strokeWidth="1" strokeOpacity="0.45" />
          <line x1="3" y1="18" x2="33" y2="18" stroke={strokeAccent} strokeWidth="1" strokeOpacity="0.45" />
          <circle cx="10" cy="14" r="2" fill={gold} />
          <circle cx="18" cy="14" r="2" fill={strokeMain} />
          <circle cx="26" cy="14" r="2" fill={strokeAccent} />
        </svg>
      );
    case 'video-studio':
      return (
        <svg viewBox="0 0 36 28" className="h-5 w-7 md:h-6 md:w-8" fill="none">
          <circle cx="11" cy="7" r="3.2" stroke={strokeAccent} strokeWidth="1.5" />
          <circle cx="19" cy="7" r="3.2" stroke={strokeAccent} strokeWidth="1.5" />
          <rect x="6" y="11" width="18" height="12" rx="2" stroke={strokeMain} strokeWidth="1.6" />
          <path d="M24 13.5 L31 10.5 V23.5 L24 20.5 Z" fill={strokeAccent} fillOpacity="0.25" stroke={strokeAccent} strokeWidth="1.5" />
          <circle cx="15" cy="17" r="3" stroke={gold} strokeWidth="1.5" />
        </svg>
      );
    case 'design-atelier':
      return (
        <svg viewBox="0 0 36 28" className="h-5 w-7 md:h-6 md:w-8" fill="none">
          <rect x="5" y="5" width="14" height="18" rx="2" stroke={strokeMain} strokeWidth="1.5" />
          <circle cx="12" cy="12" r="3.5" fill={strokeAccent} />
          <path d="M21 21 L28 7 L31 10 L24 24 L20 25 Z" fill={gold} stroke={strokeMain} strokeWidth="1.1" />
        </svg>
      );
    case 'roadmap':
      return (
        <svg viewBox="0 0 36 28" className="h-5 w-7 md:h-6 md:w-8" fill="none">
          <rect x="5" y="17" width="6" height="7" rx="1" fill={strokeAccent} fillOpacity="0.55" />
          <rect x="15" y="12" width="6" height="12" rx="1" fill={strokeAccent} />
          <rect x="25" y="6" width="6" height="18" rx="1" fill={gold} />
          <path d="M5 13 L15 8 L25 4" stroke={strokeMain} strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    case 'certifications':
      return (
        <svg viewBox="0 0 36 28" className="h-5 w-7 md:h-6 md:w-8" fill="none">
          <rect x="5" y="4" width="22" height="19" rx="2" stroke={strokeMain} strokeWidth="1.5" />
          <line x1="9" y1="9" x2="19" y2="9" stroke={strokeAccent} strokeWidth="1.5" strokeLinecap="round" />
          <line x1="9" y1="13" x2="17" y2="13" stroke={strokeAccent} strokeWidth="1.2" strokeLinecap="round" />
          <circle cx="25" cy="18" r="4.5" fill={gold} />
          <path d="M23 22 L22 26 L25 24.5 L28 26 L27 22" fill={gold} />
        </svg>
      );
    case 'awards':
      return (
        <svg viewBox="0 0 36 28" className="h-5 w-7 md:h-6 md:w-8" fill="none">
          <path d="M11 5 H25 V12 C25 16.5 21.8 19.5 18 19.5 C14.2 19.5 11 16.5 11 12 V5 Z" fill={gold} fillOpacity="0.25" stroke={gold} strokeWidth="1.7" />
          <path d="M11 7 H7 C7 11 9 13 11 13 M25 7 H29 C29 11 27 13 25 13" stroke={gold} strokeWidth="1.4" />
          <path d="M18 19.5 V24 M13 24 H23" stroke={strokeMain} strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
    case 'careers':
      return (
        <svg viewBox="0 0 36 28" className="h-5 w-7 md:h-6 md:w-8" fill="none">
          <circle cx="18" cy="14" r="9.5" stroke={strokeAccent} strokeWidth="1.6" />
          <path d="M18 7 L21 14 L18 21 L15 14 Z" fill={gold} fillOpacity="0.9" />
          <circle cx="18" cy="14" r="1.5" fill={strokeMain} />
        </svg>
      );
    case 'pipeline-mission':
      return (
        <svg viewBox="0 0 36 28" className="h-5 w-7 md:h-6 md:w-8" fill="none">
          <path d="M6 10 L30 5 L31 9 L7 14 Z" fill={gold} />
          <rect x="6" y="13" width="24" height="12" rx="1.8" stroke={gold} strokeWidth="1.5" />
          <path d="M15 16.5 L22 19 L15 21.5 Z" fill={strokeMain} />
        </svg>
      );
    case 'aptitude-quiz':
      return (
        <svg viewBox="0 0 36 28" className="h-5 w-7 md:h-6 md:w-8" fill="none">
          <rect x="5" y="5" width="26" height="16" rx="2.5" stroke={gold} strokeWidth="1.6" />
          <path d="M18 8.5 L19.3 12 L22.8 13.2 L19.3 14.4 L18 17.8 L16.7 14.4 L13.2 13.2 L16.7 12 Z" fill={gold} />
          <path d="M14 24 H22" stroke={strokeMain} strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'welcome-closing':
      return (
        <svg viewBox="0 0 36 28" className="h-5 w-7 md:h-6 md:w-8" fill="none">
          <rect x="5" y="5" width="26" height="18" rx="2.5" stroke={strokeAccent} strokeWidth="1.6" />
          <circle cx="13" cy="12" r="2.2" fill={gold} />
          <path d="M8 20 L15 14 L20 18 L24 15 L29 20" stroke={strokeMain} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    default:
      return null;
  }
};
