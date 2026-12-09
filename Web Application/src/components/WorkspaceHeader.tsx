import React, { useEffect, useRef, useState } from 'react';
import {
  Bell,
  ChevronDown,
  Compass,
  Menu,
  MessageCircle,
  Settings,
  ShoppingBag,
  Users,
  Zap,
} from 'lucide-react';
import { t } from '../i18n/translations';
import { AppLanguage, UserProfile, WorkspaceMode } from '../types/campus';
import { BrandLogo } from './BrandLogo';
import { UserAvatar } from './UserAvatar';

interface WorkspaceHeaderProps {
  user: UserProfile;
  activeMode: WorkspaceMode;
  language: AppLanguage;
  unreadNotificationsCount: number;
  unreadMessagesCount: number;
  cartItemCount: number;
  onSelectMode: (mode: WorkspaceMode) => void;
  onOpenMobileSidebar: () => void;
  onOpenNotifications: () => void;
  onOpenMessages: () => void;
  onOpenCart: () => void;
  onOpenProfile: () => void;
  onOpenSettings: () => void;
  onOpenDesignSystem: () => void;
}

const MODES: Array<{
  id: WorkspaceMode;
  label: string;
  desc: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
  activeCls: string;
}> = [
  {
    id: 'social',
    label: 'Social',
    desc: 'Feed, communities & connect',
    icon: Users,
    color: 'text-blue-500',
    activeCls: 'bg-blue-600 text-white shadow-blue-600/30',
  },
  {
    id: 'marketplace',
    label: 'Market',
    desc: 'Buy, sell & campus stores',
    icon: ShoppingBag,
    color: 'text-teal-500',
    activeCls: 'bg-teal-600 text-white shadow-teal-600/30',
  },
  {
    id: 'lostfound',
    label: 'Radar',
    desc: 'Lost & found board',
    icon: Compass,
    color: 'text-amber-500',
    activeCls: 'bg-amber-500 text-white shadow-amber-500/30',
  },
];

const Badge: React.FC<{ count: number }> = ({ count }) =>
  count > 0 ? (
    <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center tabular-nums leading-none">
      {count > 99 ? '99+' : count}
    </span>
  ) : null;

export const WorkspaceHeader: React.FC<WorkspaceHeaderProps> = ({
  user,
  activeMode,
  language,
  unreadNotificationsCount,
  unreadMessagesCount,
  cartItemCount,
  onSelectMode,
  onOpenMobileSidebar,
  onOpenNotifications,
  onOpenMessages,
  onOpenCart,
  onOpenProfile,
  onOpenSettings,
  onOpenDesignSystem,
}) => {
  const [switcherOpen, setSwitcherOpen] = useState(false);
  const switcherRef = useRef<HTMLDivElement>(null);

  const current = MODES.find((m) => m.id === activeMode) ?? MODES[0];
  const CurrentIcon = current.icon;

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (switcherRef.current && !switcherRef.current.contains(e.target as Node)) {
        setSwitcherOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  return (
    <header className="sticky top-0 z-30 bg-white/90 dark:bg-zinc-950/90 backdrop-blur-xl border-b border-zinc-200 dark:border-zinc-800 text-zinc-950 dark:text-white">
      <div className="max-w-[1440px] mx-auto px-3 sm:px-6 h-14 flex items-center justify-between gap-3">

        {/* Left: mobile menu + mode switcher */}
        <div className="flex items-center gap-2 shrink-0" ref={switcherRef}>
          {activeMode === 'social' && (
            <button
              type="button"
              onClick={onOpenMobileSidebar}
              aria-label="Open menu"
              className="lg:hidden p-2 rounded-xl text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-all cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
          )}

          {/* Mode switcher button */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setSwitcherOpen((v) => !v)}
              aria-expanded={switcherOpen}
              className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-xl border text-sm font-semibold transition-all cursor-pointer ${
                switcherOpen
                  ? 'bg-zinc-100 dark:bg-zinc-800 border-zinc-300 dark:border-zinc-600'
                  : 'bg-zinc-50 dark:bg-zinc-900 border-zinc-200 dark:border-zinc-700 hover:border-zinc-300 dark:hover:border-zinc-600'
              }`}
            >
              <span className={`w-6 h-6 rounded-lg flex items-center justify-center ${current.activeCls} shadow-sm`}>
                <CurrentIcon className="w-3.5 h-3.5" />
              </span>
              <span className="hidden sm:inline">{current.label}</span>
              <ChevronDown className={`w-3.5 h-3.5 text-zinc-400 transition-transform duration-150 ${switcherOpen ? 'rotate-180' : ''}`} />
            </button>

            {switcherOpen && (
              <div className="absolute left-0 top-full mt-2 w-64 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-2xl shadow-xl shadow-zinc-900/10 dark:shadow-black/40 p-2 z-50 animate-slide-up">
                <p className="px-3 py-1.5 text-xs font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider">
                  Switch Platform
                </p>
                {MODES.map((mode) => {
                  const Icon = mode.icon;
                  const isActive = activeMode === mode.id;
                  return (
                    <button
                      key={mode.id}
                      type="button"
                      onClick={() => { onSelectMode(mode.id); setSwitcherOpen(false); }}
                      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all cursor-pointer ${
                        isActive
                          ? 'bg-zinc-100 dark:bg-zinc-800'
                          : 'hover:bg-zinc-50 dark:hover:bg-zinc-800/60'
                      }`}
                    >
                      <span className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 shadow-sm ${isActive ? mode.activeCls : 'bg-zinc-100 dark:bg-zinc-800 ' + mode.color}`}>
                        <Icon className="w-4 h-4" />
                      </span>
                      <div className="text-left flex-1 min-w-0">
                        <p className="text-sm font-bold text-zinc-900 dark:text-white">{mode.label}</p>
                        <p className="text-xs text-zinc-500 dark:text-zinc-400 truncate">{mode.desc}</p>
                      </div>
                      {isActive && (
                        <span className="w-2 h-2 rounded-full bg-green-500 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Center: Brand */}
        <div className="flex-1 flex justify-center">
          <button
            type="button"
            onClick={() => onSelectMode('social')}
            className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-xl cursor-pointer"
          >
            <BrandLogo size="header" />
          </button>
        </div>

        {/* Right: actions */}
        <div className="flex items-center gap-0.5 sm:gap-1 shrink-0">
          {/* Design system (desktop only) */}
          <button
            type="button"
            onClick={onOpenDesignSystem}
            title="Mobile UI"
            className="hidden lg:inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-xl text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-all cursor-pointer"
          >
            <Zap className="w-3.5 h-3.5" />
            <span>Mobile UI</span>
          </button>

          <button
            type="button"
            onClick={onOpenSettings}
            title="Settings"
            className="p-2 rounded-xl text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-all cursor-pointer"
          >
            <Settings className="w-4 h-4" />
          </button>

          {/* Notifications */}
          <button
            type="button"
            onClick={onOpenNotifications}
            title="Notifications"
            className="relative p-2 rounded-xl text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-all cursor-pointer"
          >
            <Bell className="w-4 h-4" />
            <Badge count={unreadNotificationsCount} />
          </button>

          {/* Messages */}
          <button
            type="button"
            onClick={onOpenMessages}
            title="Messages"
            className="relative p-2 rounded-xl text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-all cursor-pointer"
          >
            <MessageCircle className="w-4 h-4" />
            <Badge count={unreadMessagesCount} />
          </button>

          {/* Cart */}
          <button
            type="button"
            onClick={onOpenCart}
            title="Cart"
            className="relative p-2 rounded-xl text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-all cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4" />
            <Badge count={cartItemCount} />
          </button>

          {/* Avatar */}
          <button
            type="button"
            onClick={onOpenProfile}
            className="ml-1 flex items-center gap-2 px-1.5 py-1 rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-all cursor-pointer"
          >
            <UserAvatar src={user.avatarUrl} name={user.name} initials={user.avatarInitials} size="xs" online />
            <span className="hidden xl:inline text-sm font-semibold text-zinc-700 dark:text-zinc-300 max-w-[90px] truncate">
              {user.name.split(' ')[0]}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
};
