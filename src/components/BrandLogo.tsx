import React from 'react';

interface BrandLogoProps {
  className?: string;
  variant?: 'light' | 'dark' | 'auto';
  showTagline?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  className = 'h-10',
  variant = 'auto',
  showTagline = false,
}) => {
  const isLight = variant === 'light';
  
  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      {/* Official Emblem: Flaming Torch + "H" Classical Gateway within Circle */}
      <svg
        viewBox="0 0 100 100"
        className="h-10 w-10 shrink-0"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Outer Circular Arc */}
        <circle
          cx="50"
          cy="52"
          r="40"
          stroke="#E63956"
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray="210 40"
          transform="rotate(-85 50 52)"
        />
        
        {/* Flame in Pink/Crimson with Amber core */}
        <path
          d="M50 10C53 18 63 26 62 38C61 46 54 50 50 50C46 50 39 46 38 38C37 28 47 20 50 10Z"
          fill="url(#hsa-flame-gradient)"
        />
        <path
          d="M50 20C51.5 25 56 30 55.5 37C55 42 51.5 44 50 44C48.5 44 45 42 44.5 37C44 31 48.5 27 50 20Z"
          fill="#FFAA00"
          opacity="0.85"
        />

        {/* The Gateway "H" Pillars & Crossbar in Deep Himalayan Navy */}
        {/* Horizontal Top Basin / Lintels */}
        <path
          d="M25 44H33V49H67V44H75V54H25V44Z"
          fill={isLight ? '#93c5fd' : '#122B55'}
        />
        {/* Left Vertical Pillar */}
        <rect
          x="33"
          y="49"
          width="8"
          height="38"
          rx="1"
          fill={isLight ? '#93c5fd' : '#122B55'}
        />
        {/* Right Vertical Pillar */}
        <rect
          x="59"
          y="49"
          width="8"
          height="38"
          rx="1"
          fill={isLight ? '#93c5fd' : '#122B55'}
        />
        {/* Center Crossbars for the "H" structure */}
        <rect
          x="41"
          y="61"
          width="18"
          height="7"
          fill={isLight ? '#93c5fd' : '#122B55'}
        />
        <rect
          x="41"
          y="74"
          width="18"
          height="6"
          fill={isLight ? '#93c5fd' : '#122B55'}
        />

        <defs>
          <linearGradient id="hsa-flame-gradient" x1="50" y1="10" x2="50" y2="50" gradientUnits="userSpaceOnUse">
            <stop stopColor="#F43F5E" />
            <stop offset="1" stopColor="#E11D48" />
          </linearGradient>
        </defs>
      </svg>

      {/* Typography */}
      <div className="flex flex-col leading-tight">
        <span
          className={`font-serif-title text-base sm:text-lg font-bold tracking-tight ${
            isLight ? 'text-white' : 'text-slate-900'
          }`}
        >
          Himalayan Synergy
        </span>
        <div className="flex items-center gap-1.5">
          <span
            className={`text-xs sm:text-sm font-bold tracking-wider uppercase ${
              isLight ? 'text-[#FBBF24]' : 'text-[#2563EB]'
            }`}
          >
            Academia
          </span>
        </div>
        {showTagline && (
          <span className={`text-[10px] hidden sm:block font-medium ${isLight ? 'text-slate-300' : 'text-slate-500'}`}>
            Siliguri · Global Skills &amp; Languages
          </span>
        )}
      </div>
    </div>
  );
};
