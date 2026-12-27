import React from 'react';

interface BrandLogoProps {
  className?: string;
  compact?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  className = '',
  compact = true,
}) => {

  return (
    <span className={`inline-flex items-center gap-3 whitespace-nowrap shrink-0 select-none ${className}`}>
      <svg
        width="38"
        height="34"
        viewBox="0 0 48 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="asma-loop-gold" x1="6" y1="32" x2="42" y2="10" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FDE68A" />
            <stop offset="50%" stopColor="#F59E0B" />
            <stop offset="100%" stopColor="#D97706" />
          </linearGradient>
        </defs>
        {/* Continuous stylized 'A' apex loop inspired by the official ASMA mark */}
        <path
          d="M22 6C17.5 6 12.5 14 8.5 23.5C6.2 29 9.5 33.5 14.5 31.5C19.5 29.5 27.5 22 36 16.5"
          stroke="#FFFFFF"
          className="stroke-neutral-900 dark:stroke-white"
          strokeWidth="4.2"
          strokeLinecap="round"
        />
        <path
          d="M22 6C25.5 6 29.5 14.5 32.5 23.5C34.2 28.5 31 32.5 26.5 30.5C22.5 28.8 17.5 24 12.5 23.5"
          stroke="#FFFFFF"
          className="stroke-neutral-900 dark:stroke-white"
          strokeWidth="4"
          strokeLinecap="round"
        />
        {/* Dynamic Warm Gold orbital sweep & node */}
        <path
          d="M11 31C18 26.5 27.5 19.5 39 14.5"
          stroke="url(#asma-loop-gold)"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        <circle cx="40.5" cy="14" r="4" fill="#FBBF24" />
      </svg>
      {compact ? (
        <span className="font-display text-lg font-bold tracking-tight text-neutral-900 dark:text-white">
          ASMA <span className="text-[#B45309] dark:text-[#F59E0B]">Intelligent Systems</span>
        </span>
      ) : (
        <span className="flex flex-col">
          <span className="font-display text-lg font-bold tracking-tight text-neutral-900 dark:text-white leading-none">
            ASMA <span className="text-[#B45309] dark:text-[#F59E0B]">Intelligent Systems</span>
          </span>
          <span className="text-xs text-[#B45309] dark:text-[#FBBF24] italic font-medium mt-1">
            Intelligence That Drives Innovation
          </span>
        </span>
      )}
    </span>
  );
};
