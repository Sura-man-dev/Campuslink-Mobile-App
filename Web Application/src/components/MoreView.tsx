import React from 'react';
import {
  Building2,
  Compass,
  Globe,
  LogOut,
  Monitor,
  Moon,
  PanelLeft,
  PanelLeftClose,
  Settings,
  ShoppingBag,
  Smartphone,
  Sun,
  Users,
} from 'lucide-react';
import { ETHIOPIAN_UNIVERSITIES } from '../data/seedData';
import { getUniversityDisplayName, t } from '../i18n/translations';
import { AppLanguage, AppTheme, UserProfile, WorkspaceMode } from '../types/campus';

interface MoreViewProps {
  user: UserProfile;
  theme: AppTheme;
  language: AppLanguage;
  sidebarCollapsed: boolean;
  onChangeTheme: (theme: AppTheme) => void;
  onChangeLanguage: (language: AppLanguage) => void;
  onToggleSidebarCollapsed: (collapsed: boolean) => void;
  onSelectMode: (mode: WorkspaceMode) => void;
  onOpenSettings: () => void;
  onOpenDesignSystem: () => void;
  onOpenProfile: () => void;
  onSignOut: () => void;
}

export const MoreView: React.FC<MoreViewProps> = ({
  user,
  theme,
  language,
  sidebarCollapsed,
  onChangeTheme,
  onChangeLanguage,
  onToggleSidebarCollapsed,
  onSelectMode,
  onOpenSettings,
  onOpenDesignSystem,
  onOpenProfile,
  onSignOut,
}) => {
  return (
    <div className="space-y-4">
      {/* Inline Workspace Settings inside More Tools */}
      <section
        aria-label={t(language, 'settingsTitle')}
        className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-5 space-y-4"
      >
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h1 className="font-display text-xl font-bold text-zinc-950 dark:text-white flex items-center gap-2">
              <Settings className="w-5 h-5 text-blue-600 dark:text-blue-400" aria-hidden="true" />
              <span>
                {t(language, 'navMore')} · {t(language, 'navSettings')}
              </span>
            </h1>
            <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1">
              {t(language, 'settingsSubtitle')}
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenSettings}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-bold bg-blue-600 text-white hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 rounded-xl cursor-pointer transition-colors"
          >
            <Settings className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t(language, 'openFullSettings')}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2 border-t border-zinc-200 dark:border-zinc-800">
          {/* Theme Switcher */}
          <div className="p-3.5 rounded-xl bg-zinc-50 dark:bg-black border border-zinc-200 dark:border-zinc-800 space-y-2.5">
            <p className="text-xs font-bold text-zinc-950 dark:text-white flex items-center gap-1.5">
              <Monitor className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" aria-hidden="true" />
              <span>{t(language, 'appearanceHeading')}</span>
            </p>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => onChangeTheme('dark')}
                aria-pressed={theme === 'dark'}
                className={`px-2.5 py-2 rounded-xl text-xs font-bold border inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                  theme === 'dark'
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:border-zinc-800 hover:border-blue-500'
                }`}
              >
                <Moon className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Black</span>
              </button>
              <button
                type="button"
                onClick={() => onChangeTheme('light')}
                aria-pressed={theme === 'light'}
                className={`px-2.5 py-2 rounded-xl text-xs font-bold border inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                  theme === 'light'
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:border-zinc-800 hover:border-blue-500'
                }`}
              >
                <Sun className="w-3.5 h-3.5" aria-hidden="true" />
                <span>White</span>
              </button>
            </div>
          </div>

          {/* Language Switcher */}
          <div className="p-3.5 rounded-xl bg-zinc-50 dark:bg-black border border-zinc-200 dark:border-zinc-800 space-y-2.5">
            <p className="text-xs font-bold text-zinc-950 dark:text-white flex items-center gap-1.5">
              <Globe className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" aria-hidden="true" />
              <span>{t(language, 'languageHeading')}</span>
            </p>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => onChangeLanguage('en')}
                aria-pressed={language === 'en'}
                className={`px-2.5 py-2 rounded-xl text-xs font-bold border cursor-pointer transition-colors ${
                  language === 'en'
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:border-zinc-800 hover:border-blue-500'
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => onChangeLanguage('am')}
                aria-pressed={language === 'am'}
                className={`px-2.5 py-2 rounded-xl text-xs font-bold border cursor-pointer transition-colors ${
                  language === 'am'
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:border-zinc-800 hover:border-blue-500'
                }`}
              >
                አማርኛ
              </button>
            </div>
          </div>

          {/* Sidebar Collapse Switcher */}
          <div className="p-3.5 rounded-xl bg-zinc-50 dark:bg-black border border-zinc-200 dark:border-zinc-800 space-y-2.5">
            <p className="text-xs font-bold text-zinc-950 dark:text-white flex items-center gap-1.5">
              <PanelLeft className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" aria-hidden="true" />
              <span>{t(language, 'layoutHeading')}</span>
            </p>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => onToggleSidebarCollapsed(false)}
                aria-pressed={!sidebarCollapsed}
                className={`px-2.5 py-2 rounded-xl text-xs font-bold border inline-flex items-center justify-center gap-1 cursor-pointer transition-colors ${
                  !sidebarCollapsed
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:border-zinc-800 hover:border-blue-500'
                }`}
              >
                <PanelLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Full</span>
              </button>
              <button
                type="button"
                onClick={() => onToggleSidebarCollapsed(true)}
                aria-pressed={sidebarCollapsed}
                className={`px-2.5 py-2 rounded-xl text-xs font-bold border inline-flex items-center justify-center gap-1 cursor-pointer transition-colors ${
                  sidebarCollapsed
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:border-zinc-800 hover:border-blue-500'
                }`}
              >
                <PanelLeftClose className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Shrink</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Platform Switcher Cards */}
      <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-5">
        <h2 className="font-display text-base font-bold text-zinc-950 dark:text-white">
          {t(language, 'switchPlatformHeading')}
        </h2>
        <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-0.5">
          {user.name} ({user.handle})
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-4">
          <button
            type="button"
            onClick={() => onSelectMode('social')}
            className="text-left p-4 rounded-xl bg-zinc-50 dark:bg-black border border-zinc-200 dark:border-zinc-800 hover:border-blue-600 dark:hover:border-blue-500 transition-colors cursor-pointer"
          >
            <Users className="w-5 h-5 text-blue-600 dark:text-blue-400 mb-2" />
            <p className="font-display font-bold text-sm text-zinc-950 dark:text-white">
              {t(language, 'modeSocial')}
            </p>
            <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1">
              {t(language, 'modeSocialDesc')}
            </p>
          </button>

          <button
            type="button"
            onClick={() => onSelectMode('marketplace')}
            className="text-left p-4 rounded-xl bg-zinc-50 dark:bg-black border border-zinc-200 dark:border-zinc-800 hover:border-blue-600 dark:hover:border-blue-500 transition-colors cursor-pointer"
          >
            <ShoppingBag className="w-5 h-5 text-blue-600 dark:text-blue-400 mb-2" />
            <p className="font-display font-bold text-sm text-zinc-950 dark:text-white">
              {t(language, 'modeMarketplace')}
            </p>
            <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1">
              {t(language, 'modeMarketplaceDesc')}
            </p>
          </button>

          <button
            type="button"
            onClick={() => onSelectMode('lostfound')}
            className="text-left p-4 rounded-xl bg-zinc-50 dark:bg-black border border-zinc-200 dark:border-zinc-800 hover:border-blue-600 dark:hover:border-blue-500 transition-colors cursor-pointer"
          >
            <Compass className="w-5 h-5 text-blue-600 dark:text-blue-400 mb-2" />
            <p className="font-display font-bold text-sm text-zinc-950 dark:text-white">
              {t(language, 'modeLostFound')}
            </p>
            <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1">
              {t(language, 'modeLostFoundDesc')}
            </p>
          </button>
        </div>
      </div>

      {/* Ethiopian Universities Directory */}
      <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-5">
        <h2 className="font-display font-bold text-base text-zinc-950 dark:text-white mb-3">
          {ETHIOPIAN_UNIVERSITIES.length} {t(language, 'universitiesCountLabel')}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {ETHIOPIAN_UNIVERSITIES.map((uni) => (
            <div
              key={uni.id}
              className="p-3.5 rounded-xl bg-zinc-50 dark:bg-black border border-zinc-200 dark:border-zinc-800"
            >
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-blue-600 dark:text-blue-400">{uni.shortName}</span>
                <span className="text-zinc-600 dark:text-zinc-400">{uni.city}</span>
              </div>
              <p className="text-sm font-bold text-zinc-800 dark:text-zinc-200 mt-1">
                {getUniversityDisplayName(uni, language)}
              </p>
              <p className="text-[11px] text-zinc-500 mt-1">{uni.studentCountLabel}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onOpenDesignSystem}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-bold bg-blue-600 text-white hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 border border-blue-600 rounded-xl cursor-pointer"
          >
            <Smartphone className="w-4 h-4" />
            <span>{t(language, 'mobileUi')}</span>
          </button>
          <button
            type="button"
            onClick={onOpenProfile}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-zinc-900 dark:text-white bg-zinc-50 dark:bg-black border border-zinc-300 dark:border-zinc-700 hover:border-blue-600 dark:hover:border-blue-500 rounded-xl cursor-pointer"
          >
            <Building2 className="w-4 h-4" />
            <span>{user.handle}</span>
          </button>
        </div>

        <button
          type="button"
          onClick={onSignOut}
          className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-red-600 dark:text-red-400 bg-zinc-50 dark:bg-black border border-zinc-200 dark:border-zinc-800 hover:border-red-500 rounded-xl cursor-pointer"
        >
          <LogOut className="w-4 h-4" />
          <span>{t(language, 'signOut')}</span>
        </button>
      </div>
    </div>
  );
};
