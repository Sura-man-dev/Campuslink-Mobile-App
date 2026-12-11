import React from 'react';

interface BrandLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'header';
}

const LOGO_SRC = '/src/assets/images/Glossy%20Double-C%20Graduation%20Emblem.png';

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
      ? 'w-7 h-7 sm:w-8 sm:h-8'
      : size === 'lg'
      ? 'w-10 h-10'
      : 'w-8 h-8';

  return (
    <span
      className={`inline-flex items-center gap-2.5 font-display font-bold tracking-tight text-zinc-950 dark:text-white whitespace-nowrap shrink-0 ${textSize} ${className}`}
    >
      <span className={`${iconSize} shrink-0 rounded-xl overflow-hidden shadow-sm ring-1 ring-black/5 dark:ring-white/10 bg-white/5`}>
        <img src={LOGO_SRC} alt="CampusLink logo" className="w-full h-full object-contain" />
      </span>
      <span>
        Campus<span className="text-blue-600 dark:text-blue-400">Link</span>
      </span>
    </span>
  );
};
