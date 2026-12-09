import React from 'react';

interface BrandLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'header';
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ className = '', size = 'md' }) => {
  const textSize =
    size === 'lg'
      ? 'text-2xl'
      : size === 'sm'
      ? 'text-sm'
      : size === 'header'
      ? 'text-base sm:text-lg'
      : 'text-lg';

  const iconSize =
    size === 'sm'
      ? 'w-6 h-6'
      : size === 'header'
      ? 'w-6 h-6 sm:w-7 sm:h-7'
      : size === 'lg'
      ? 'w-9 h-9'
      : 'w-7 h-7';

  return (
    <span
      className={`inline-flex items-center gap-2 font-display font-bold tracking-tight text-zinc-950 dark:text-white whitespace-nowrap shrink-0 ${textSize} ${className}`}
    >
      {/* Modern icon mark */}
      <span className={`${iconSize} shrink-0 relative`}>
        <svg viewBox="0 0 36 36" fill="none" aria-hidden="true" className="w-full h-full">
          {/* Outer rounded square */}
          <rect width="36" height="36" rx="9" fill="url(#brandGrad)" />
          {/* Four connection dots */}
          <circle cx="12" cy="12" r="3.5" fill="white" fillOpacity="0.95" />
          <circle cx="24" cy="12" r="3.5" fill="white" fillOpacity="0.95" />
          <circle cx="12" cy="24" r="3.5" fill="white" fillOpacity="0.95" />
          <circle cx="24" cy="24" r="3.5" fill="white" fillOpacity="0.95" />
          {/* Link lines */}
          <line x1="12" y1="12" x2="24" y2="12" stroke="white" strokeWidth="1.8" strokeOpacity="0.6" />
          <line x1="12" y1="24" x2="24" y2="24" stroke="white" strokeWidth="1.8" strokeOpacity="0.6" />
          <line x1="12" y1="12" x2="12" y2="24" stroke="white" strokeWidth="1.8" strokeOpacity="0.6" />
          <line x1="24" y1="12" x2="24" y2="24" stroke="white" strokeWidth="1.8" strokeOpacity="0.6" />
          {/* Center dot */}
          <circle cx="18" cy="18" r="2" fill="white" fillOpacity="0.85" />
          <defs>
            <linearGradient id="brandGrad" x1="0" y1="0" x2="36" y2="36" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#2563EB" />
              <stop offset="100%" stopColor="#7C3AED" />
            </linearGradient>
          </defs>
        </svg>
      </span>
      <span>
        Campus<span className="text-blue-600 dark:text-blue-400">Link</span>
      </span>
    </span>
  );
};
