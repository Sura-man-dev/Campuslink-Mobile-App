import React from 'react';
import {
  Briefcase,
  History,
  Home,
  Layers,
  MessageCircle,
  MoreHorizontal,
  PanelLeftClose,
  PanelLeftOpen,
  Plus,
  Settings,
  Users,
  X,
} from 'lucide-react';
import { ETHIOPIAN_UNIVERSITIES } from '../data/seedData';
import { getUniversityDisplayName, t } from '../i18n/translations';
import { AppLanguage, SidebarSection, UserProfile, WorkspaceMode } from '../types/campus';
import { UserAvatar } from './UserAvatar';

interface WorkspaceSidebarProps {
  user: UserProfile;
  activeMode: WorkspaceMode;
  activeSection: SidebarSection;
  language: AppLanguage;
  collapsed: boolean;
  onToggleCollapse: () => void;
  unreadMessagesCount: number;
  pendingConnectionsCount: number;
  communitiesCount: number;
  internshipsCount: number;
  mobileOpen: boolean;
  onSelectSection: (section: SidebarSection) => void;
  onSelectMode: (mode: WorkspaceMode) => void;
  onPrimaryAction: () => void;
  onOpenProfile: () => void;
  onOpenSettings: () => void;
  onCloseMobile: () => void;
}

export const WorkspaceSidebar: React.FC<WorkspaceSidebarProps> = ({
  user,
  activeMode,
  activeSection,
  language,
  collapsed,
  onToggleCollapse,
  unreadMessagesCount,
  pendingConnectionsCount,
  communitiesCount,
  internshipsCount,
  mobileOpen,
  onSelectSection,
  onSelectMode,
  onPrimaryAction,
  onOpenProfile,
  onOpenSettings,
  onCloseMobile,
}) => {
  const userUni = ETHIOPIAN_UNIVERSITIES.find((u) => u.id === user.universityId);

  const navItems: Array<{
    id: SidebarSection;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    badge?: number;
  }> = [
    { id: 'home',        label: t(language, 'navHome'),        icon: Home },
    { id: 'communities', label: t(language, 'navCommunities'), icon: Layers,         badge: communitiesCount },
    { id: 'connect',     label: t(language, 'navConnect'),     icon: Users,          badge: pendingConnectionsCount || undefined },
    { id: 'chat',        label: t(language, 'navChat'),        icon: MessageCircle,  badge: unreadMessagesCount || undefined },
    { id: 'internships', label: t(language, 'navInternships'), icon: Briefcase,      badge: internshipsCount },
    { id: 'history',     label: t(language, 'navHistory'),     icon: History },
    { id: 'more',        label: t(language, 'navMore'),        icon: MoreHorizontal },
  ];

  const renderBody = (isMobile: boolean) => {
    const rail = collapsed && !isMobile;

    return (
      <div className={`flex flex-col h-full bg-white dark:bg-zinc-950 border-r border-zinc-200 dark:border-zinc-800 py-4 ${rail ? 'px-2' : 'px-3'}`}>
        {/* Header row */}
        {!isMobile && (
          <div className={`flex items-center mb-4 ${rail ? 'justify-center' : 'justify-between px-1'}`}>
            {!rail && (
              <span className="text-[11px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest">
                Navigation
              </span>
            )}
            <button
              type="button"
              onClick={onToggleCollapse}
              className="w-7 h-7 rounded-lg flex items-center justify-center text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-all cursor-pointer"
              title={rail ? 'Expand' : 'Collapse'}
            >
              {rail ? <PanelLeftOpen className="w-4 h-4" /> : <PanelLeftClose className="w-4 h-4" />}
            </button>
          </div>
        )}

        {/* User card */}
        <button
          type="button"
          onClick={() => { onOpenProfile(); onCloseMobile(); }}
          className={`w-full mb-4 rounded-xl bg-gradient-to-br from-zinc-50 to-zinc-100 dark:from-zinc-900 dark:to-zinc-800 border border-zinc-200 dark:border-zinc-700 hover:border-zinc-300 dark:hover:border-zinc-600 transition-all cursor-pointer ${
            rail ? 'p-2 flex justify-center' : 'p-3 flex items-center gap-3 text-left'
          }`}
        >
          <UserAvatar src={user.avatarUrl} name={user.name} initials={user.avatarInitials} size="sm" online />
          {!rail && (
            <div className="min-w-0 flex-1">
              <p className="text-sm font-bold text-zinc-900 dark:text-white truncate">{user.name}</p>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 truncate">
                {userUni?.shortName ?? 'AAU'}
              </p>
            </div>
          )}
        </button>

        {/* Create / action button */}
        <button
          type="button"
          onClick={() => { onPrimaryAction(); onCloseMobile(); }}
          className={`w-full mb-4 py-2.5 rounded-xl font-semibold text-sm text-white bg-blue-600 hover:bg-blue-500 shadow-sm shadow-blue-600/30 transition-all cursor-pointer flex items-center justify-center gap-2`}
        >
          <Plus className="w-4 h-4 shrink-0" />
          {!rail && <span>{t(language, 'createPostCta')}</span>}
        </button>

        {/* Nav items */}
        <nav className="flex-1 space-y-0.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => { onSelectSection(item.id); onCloseMobile(); }}
                aria-current={active ? 'page' : undefined}
                className={`w-full flex items-center rounded-xl text-sm transition-all cursor-pointer ${
                  rail ? 'justify-center px-0 py-3' : 'justify-between px-3 py-2.5'
                } ${
                  active
                    ? 'bg-blue-50 dark:bg-blue-950/50 text-blue-700 dark:text-blue-300 font-semibold'
                    : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-800/80 hover:text-zinc-900 dark:hover:text-white'
                }`}
              >
                <span className="flex items-center gap-3">
                  <Icon className={`w-4 h-4 shrink-0 ${active ? 'text-blue-600 dark:text-blue-400' : ''}`} />
                  {!rail && <span>{item.label}</span>}
                </span>
                {!rail && item.badge !== undefined && item.badge > 0 && (
                  <span className={`text-xs font-bold tabular-nums px-1.5 py-0.5 rounded-full ${
                    active
                      ? 'bg-blue-100 dark:bg-blue-900/60 text-blue-700 dark:text-blue-300'
                      : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400'
                  }`}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Settings shortcut */}
        {!rail && (
          <div className="mt-4 pt-4 border-t border-zinc-100 dark:border-zinc-800">
            <button
              type="button"
              onClick={() => { onOpenSettings(); onCloseMobile(); }}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-zinc-500 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-800/80 hover:text-zinc-900 dark:hover:text-white transition-all cursor-pointer"
            >
              <Settings className="w-4 h-4 shrink-0" />
              <span>{t(language, 'navSettings')}</span>
            </button>
            <p className="mt-3 px-3 text-[11px] text-zinc-400 dark:text-zinc-600">
              CampusLink · {userUni?.shortName ?? 'Ethiopia'}
            </p>
          </div>
        )}

        {/* Mobile mode switcher */}
        {isMobile && (
          <div className="mt-4 pt-4 border-t border-zinc-100 dark:border-zinc-800 space-y-1">
            <p className="px-3 text-[11px] font-bold text-zinc-400 uppercase tracking-widest mb-2">Switch Platform</p>
            {(['social', 'marketplace', 'lostfound'] as const).map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => { onSelectMode(mode); onCloseMobile(); }}
                className={`w-full text-left px-3 py-2.5 rounded-xl text-sm font-medium cursor-pointer transition-all ${
                  activeMode === mode
                    ? 'bg-blue-600 text-white font-semibold'
                    : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-800'
                }`}
              >
                {mode === 'social' ? '🌐 Social Feed' : mode === 'marketplace' ? '🛍 Campus Market' : '🔍 Lost & Found'}
              </button>
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <>
      {/* Desktop sidebar */}
      <aside
        className={`hidden lg:block shrink-0 sticky top-14 h-[calc(100vh-3.5rem)] overflow-y-auto transition-all duration-200 ${
          collapsed ? 'w-[64px]' : 'w-56'
        }`}
      >
        {renderBody(false)}
      </aside>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onCloseMobile} />
          <div className="relative w-72 bg-white dark:bg-zinc-950 h-full shadow-2xl flex flex-col">
            <div className="h-14 px-4 flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800">
              <span className="font-display font-bold text-zinc-900 dark:text-white">Menu</span>
              <button
                type="button"
                onClick={onCloseMobile}
                className="p-2 rounded-xl text-zinc-500 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-all cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto">{renderBody(true)}</div>
          </div>
        </div>
      )}
    </>
  );
};
