import React from 'react';

interface BrandLogoProps {
  className?: string;
  compact?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ className = '', compact = true }) => {
  return (
    <span className={`inline-flex items-center gap-3 whitespace-nowrap shrink-0 select-none ${className}`}>
      <svg
        width="34"
        height="34"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="asma-grad-primary" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#00FFFF" />
            <stop offset="55%" stopColor="#00D4FF" />
            <stop offset="100%" stopColor="#0284C7" />
          </linearGradient>
          <linearGradient id="asma-grad-core" x1="8" y1="8" x2="32" y2="32" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#071A3D" />
            <stop offset="100%" stopColor="#0B2559" />
          </linearGradient>
        </defs>
        {/* Outer precision hexagon */}
        <path
          d="M20 2.5L35.5 11.25V28.75L20 37.5L4.5 28.75V11.25L20 2.5Z"
          fill="url(#asma-grad-core)"
          stroke="url(#asma-grad-primary)"
          strokeWidth="2"
        />
        {/* Inner stylized 'A' neural circuit apex */}
        <path
          d="M20 9L29.5 28H25.2L23.1 23.5H16.9L14.8 28H10.5L20 9ZM21.5 19.8L20 16.2L18.5 19.8H21.5Z"
          fill="url(#asma-grad-primary)"
        />
        {/* Orbital interconnect nodes */}
        <circle cx="20" cy="6" r="1.5" fill="#00FFFF" />
        <circle cx="10.5" cy="28" r="1.5" fill="#00D4FF" />
        <circle cx="29.5" cy="28" r="1.5" fill="#00D4FF" />
      </svg>
      {compact ? (
        <span className="font-display text-lg font-bold tracking-tight text-slate-900 dark:text-white">
          ASMA <span className="text-[#0284C7] dark:text-[#00D4FF]">Intelligent Systems</span>
        </span>
      ) : (
        <span className="flex flex-col">
          <span className="font-display text-lg font-bold tracking-tight text-slate-900 dark:text-white leading-none">
            ASMA <span className="text-[#0284C7] dark:text-[#00D4FF]">Intelligent Systems</span>
          </span>
          <span className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Intelligence That Drives Innovation
          </span>
        </span>
      )}
    </span>
  );
};
