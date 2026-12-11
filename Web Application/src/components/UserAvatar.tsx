import React, { useState } from 'react';

interface UserAvatarProps {
  src?: string;
  name: string;
  initials?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  online?: boolean;
}

const SIZE_CLASSES: Record<NonNullable<UserAvatarProps['size']>, string> = {
  xs: 'w-7 h-7 text-[10px]',
  sm: 'w-8 h-8 text-xs',
  md: 'w-10 h-10 text-sm',
  lg: 'w-12 h-12 text-sm',
  xl: 'w-20 h-20 text-xl',
};

const INDICATOR_SIZE: Record<NonNullable<UserAvatarProps['size']>, string> = {
  xs: 'w-2 h-2 border',
  sm: 'w-2.5 h-2.5 border',
  md: 'w-3 h-3 border-2',
  lg: 'w-3.5 h-3.5 border-2',
  xl: 'w-5 h-5 border-2',
};

// Generate a consistent gradient color from name
const getGradient = (name: string) => {
  const gradients = [
    'from-blue-500 to-violet-600',
    'from-teal-500 to-blue-600',
    'from-violet-500 to-pink-600',
    'from-orange-500 to-amber-600',
    'from-green-500 to-teal-600',
    'from-pink-500 to-rose-600',
  ];
  const idx = name.charCodeAt(0) % gradients.length;
  return gradients[idx];
};

export const UserAvatar: React.FC<UserAvatarProps> = ({
  src,
  name,
  initials,
  size = 'md',
  className = '',
  online,
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  const fallbackText =
    initials ||
    name
      .trim()
      .split(/\s+/)
      .map((part) => part[0])
      .join('')
      .slice(0, 2)
      .toUpperCase() ||
    'CL';

  const gradient = getGradient(name);

  const wrapperCls = `relative inline-flex shrink-0 ${className}`;

  if (src && !imgFailed) {
    return (
      <span className={wrapperCls}>
        <img
          src={src}
          alt={`${name} avatar`}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className={`${SIZE_CLASSES[size]} rounded-full object-cover ring-2 ring-white dark:ring-zinc-900 shrink-0`}
        />
        {online !== undefined && (
          <span className={`absolute bottom-0 right-0 ${INDICATOR_SIZE[size]} rounded-full border-white dark:border-zinc-900 ${online ? 'bg-green-500' : 'bg-zinc-400'}`} />
        )}
      </span>
    );
  }

  return (
    <span className={wrapperCls}>
      <span
        aria-label={name}
        className={`${SIZE_CLASSES[size]} rounded-full bg-gradient-to-br ${gradient} text-white font-bold flex items-center justify-center shrink-0 ring-2 ring-white dark:ring-zinc-900`}
      >
        {fallbackText}
      </span>
      {online !== undefined && (
        <span className={`absolute bottom-0 right-0 ${INDICATOR_SIZE[size]} rounded-full border-white dark:border-zinc-900 ${online ? 'bg-green-500' : 'bg-zinc-400'}`} />
      )}
    </span>
  );
};
