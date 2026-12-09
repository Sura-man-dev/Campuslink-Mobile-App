import React from 'react';
import { Briefcase, Compass, Home, Layers, MessageCircle, Plus, ShoppingBag } from 'lucide-react';
import { t } from '../i18n/translations';
import { AppLanguage, SidebarSection, WorkspaceMode } from '../types/campus';

interface MobileBottomBarProps {
  activeMode: WorkspaceMode;
  activeSection: SidebarSection;
  language: AppLanguage;
  unreadMessagesCount: number;
  cartItemCount: number;
  onSelectSection: (section: SidebarSection) => void;
  onOpenMessages: () => void;
  onOpenCart: () => void;
  onPrimaryAction: () => void;
}

const NavBtn: React.FC<{
  active?: boolean;
  label: string;
  onClick: () => void;
  children: React.ReactNode;
  badge?: number;
}> = ({ active, label, onClick, children, badge }) => (
  <button
    type="button"
    onClick={onClick}
    className={`min-h-[52px] flex flex-col items-center justify-center gap-1 px-2 relative transition-all cursor-pointer ${
      active ? 'text-blue-600 dark:text-blue-400' : 'text-zinc-400 dark:text-zinc-500'
    }`}
  >
    <div className="relative">
      {children}
      {badge !== undefined && badge > 0 && (
        <span className="absolute -top-1.5 -right-2 min-w-[16px] h-4 px-0.5 bg-red-500 text-white text-[9px] font-bold rounded-full flex items-center justify-center tabular-nums leading-none">
          {badge > 9 ? '9+' : badge}
        </span>
      )}
    </div>
    <span className={`text-[10px] font-semibold leading-none ${active ? 'text-blue-600 dark:text-blue-400' : ''}`}>
      {label}
    </span>
    {active && <span className="absolute top-0 left-1/2 -translate-x-1/2 w-6 h-0.5 bg-blue-600 dark:bg-blue-400 rounded-full" />}
  </button>
);

export const MobileBottomBar: React.FC<MobileBottomBarProps> = ({
  activeMode,
  activeSection,
  language,
  unreadMessagesCount,
  cartItemCount,
  onSelectSection,
  onOpenMessages,
  onOpenCart,
  onPrimaryAction,
}) => {
  const base = 'lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 dark:bg-zinc-950/95 backdrop-blur-xl border-t border-zinc-200 dark:border-zinc-800 safe-area-pb';

  if (activeMode === 'marketplace') {
    return (
      <nav className={`${base} grid grid-cols-3 h-16`}>
        <NavBtn label={t(language, 'sellItemCta')} onClick={onPrimaryAction}>
          <span className="w-8 h-8 bg-blue-600 text-white rounded-xl flex items-center justify-center">
            <Plus className="w-4 h-4" />
          </span>
        </NavBtn>
        <NavBtn label={t(language, 'cartBag')} onClick={onOpenCart} badge={cartItemCount}>
          <ShoppingBag className="w-5 h-5" />
        </NavBtn>
        <NavBtn label={t(language, 'messages')} onClick={onOpenMessages} badge={unreadMessagesCount}>
          <MessageCircle className="w-5 h-5" />
        </NavBtn>
      </nav>
    );
  }

  if (activeMode === 'lostfound') {
    return (
      <nav className={`${base} grid grid-cols-2 h-16`}>
        <NavBtn label={t(language, 'reportLostCta')} onClick={onPrimaryAction}>
          <span className="w-8 h-8 bg-amber-500 text-white rounded-xl flex items-center justify-center">
            <Compass className="w-4 h-4" />
          </span>
        </NavBtn>
        <NavBtn label={t(language, 'messages')} onClick={onOpenMessages} badge={unreadMessagesCount}>
          <MessageCircle className="w-5 h-5" />
        </NavBtn>
      </nav>
    );
  }

  return (
    <nav className={`${base} grid grid-cols-5 h-16`}>
      <NavBtn active={activeSection === 'home'} label={t(language, 'navHome')} onClick={() => onSelectSection('home')}>
        <Home className="w-5 h-5" />
      </NavBtn>
      <NavBtn active={activeSection === 'communities'} label={t(language, 'navCommunities')} onClick={() => onSelectSection('communities')}>
        <Layers className="w-5 h-5" />
      </NavBtn>

      {/* Center create button */}
      <button
        type="button"
        onClick={() => onSelectSection('create-post')}
        className="min-h-[52px] flex flex-col items-center justify-center gap-1 cursor-pointer"
      >
        <span className="w-10 h-10 bg-blue-600 hover:bg-blue-500 text-white rounded-2xl flex items-center justify-center shadow-lg shadow-blue-600/30 transition-all">
          <Plus className="w-5 h-5" />
        </span>
      </button>

      <NavBtn active={activeSection === 'chat'} label={t(language, 'navChat')} onClick={() => onSelectSection('chat')} badge={unreadMessagesCount}>
        <MessageCircle className="w-5 h-5" />
      </NavBtn>
      <NavBtn active={activeSection === 'internships'} label={t(language, 'navInternships')} onClick={() => onSelectSection('internships')}>
        <Briefcase className="w-5 h-5" />
      </NavBtn>
    </nav>
  );
};
