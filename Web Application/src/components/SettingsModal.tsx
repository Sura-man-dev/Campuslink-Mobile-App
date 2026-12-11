import React from 'react';
import {
  Check,
  Globe,
  Monitor,
  Moon,
  PanelLeft,
  PanelLeftClose,
  Sun,
  UserCheck,
  X,
} from 'lucide-react';
import { ETHIOPIAN_UNIVERSITIES } from '../data/seedData';
import { getUniversityDisplayName, t } from '../i18n/translations';
import { AppLanguage, AppTheme, UserProfile } from '../types/campus';
import { UserAvatar } from './UserAvatar';

interface SettingsModalProps {
  isOpen: boolean;
  user?: UserProfile;
  theme: AppTheme;
  language: AppLanguage;
  sidebarCollapsed: boolean;
  onChangeTheme: (theme: AppTheme) => void;
  onChangeLanguage: (language: AppLanguage) => void;
  onToggleSidebarCollapsed: (collapsed: boolean) => void;
  onOpenProfile?: () => void;
  onClose: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  user,
  theme,
  language,
  sidebarCollapsed,
  onChangeTheme,
  onChangeLanguage,
  onToggleSidebarCollapsed,
  onOpenProfile,
  onClose,
}) => {
  if (!isOpen) return null;

  const userUni = user
    ? ETHIOPIAN_UNIVERSITIES.find((u) => u.id === user.universityId)
    : undefined;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t(language, 'settingsTitle')}
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-[2px] flex items-center justify-center p-4 overflow-y-auto"
    >
      <div className="w-full max-w-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl shadow-2xl overflow-hidden text-zinc-950 dark:text-white">
        {/* Header */}
        <div className="px-5 py-4 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between gap-3">
          <div>
            <h2 className="font-display font-bold text-lg text-zinc-950 dark:text-white">
              {t(language, 'settingsTitle')}
            </h2>
            <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-0.5">
              {t(language, 'settingsSubtitle')}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t(language, 'doneButton')}
            className="p-2 rounded-xl border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-900 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-6 max-h-[75vh] overflow-y-auto">
          {/* 1. Theme Switch: Black (Dark) <-> White (Light) */}
          <section className="space-y-3">
            <div>
              <h3 className="font-display font-bold text-sm text-zinc-950 dark:text-white flex items-center gap-2">
                <Monitor className="w-4 h-4 text-zinc-500 dark:text-zinc-400" />
                <span>{t(language, 'appearanceHeading')}</span>
              </h3>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-0.5">
                {t(language, 'appearanceDesc')}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => onChangeTheme('dark')}
                aria-pressed={theme === 'dark'}
                className={`text-left p-3.5 rounded-xl border transition-colors cursor-pointer ${
                  theme === 'dark'
                    ? 'border-blue-600 dark:border-blue-500 bg-blue-50 dark:bg-blue-950/35'
                    : 'border-zinc-200 dark:border-zinc-800 bg-white dark:bg-black hover:border-blue-400 dark:hover:border-blue-600'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <span className="inline-flex items-center gap-2 text-xs font-bold text-zinc-950 dark:text-white">
                    <Moon className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                    <span>{t(language, 'themeDarkTitle')}</span>
                  </span>
                  {theme === 'dark' && (
                    <span className="w-5 h-5 rounded-[2px] bg-blue-600 text-white inline-flex items-center justify-center">
                      <Check className="w-3 h-3" />
                    </span>
                  )}
                </div>
                <div className="h-10 rounded-[2px] bg-black border border-zinc-800 p-2 flex items-center justify-between">
                  <span className="w-16 h-2 bg-zinc-700 rounded-[1px]" />
                  <span className="w-8 h-3 bg-blue-600 rounded-[1px]" />
                </div>
                <p className="text-[11px] text-zinc-600 dark:text-zinc-400 mt-2">
                  {t(language, 'themeDarkDesc')}
                </p>
              </button>

              <button
                type="button"
                onClick={() => onChangeTheme('light')}
                aria-pressed={theme === 'light'}
                className={`text-left p-3.5 rounded-xl border transition-colors cursor-pointer ${
                  theme === 'light'
                    ? 'border-blue-600 dark:border-blue-500 bg-blue-50 dark:bg-blue-950/35'
                    : 'border-zinc-200 dark:border-zinc-800 bg-white dark:bg-black hover:border-blue-400 dark:hover:border-blue-600'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <span className="inline-flex items-center gap-2 text-xs font-bold text-zinc-950 dark:text-white">
                    <Sun className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                    <span>{t(language, 'themeLightTitle')}</span>
                  </span>
                  {theme === 'light' && (
                    <span className="w-5 h-5 rounded-[2px] bg-blue-600 text-white inline-flex items-center justify-center">
                      <Check className="w-3 h-3" />
                    </span>
                  )}
                </div>
                <div className="h-10 rounded-[2px] bg-white border border-zinc-300 p-2 flex items-center justify-between">
                  <span className="w-16 h-2 bg-zinc-300 rounded-[1px]" />
                  <span className="w-8 h-3 bg-blue-600 rounded-[1px]" />
                </div>
                <p className="text-[11px] text-zinc-600 dark:text-zinc-400 mt-2">
                  {t(language, 'themeLightDesc')}
                </p>
              </button>
            </div>
          </section>

          {/* 2. Language Switch: English <-> Amharic (አማርኛ) */}
          <section className="space-y-3 pt-4 border-t border-zinc-200 dark:border-zinc-800">
            <div>
              <h3 className="font-display font-bold text-sm text-zinc-950 dark:text-white flex items-center gap-2">
                <Globe className="w-4 h-4 text-zinc-500 dark:text-zinc-400" />
                <span>{t(language, 'languageHeading')}</span>
              </h3>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-0.5">
                {t(language, 'languageDesc')}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => onChangeLanguage('en')}
                aria-pressed={language === 'en'}
                className={`text-left p-3.5 rounded-xl border transition-colors cursor-pointer flex items-start justify-between gap-3 ${
                  language === 'en'
                    ? 'border-blue-600 dark:border-blue-500 bg-blue-50 dark:bg-blue-950/35'
                    : 'border-zinc-200 dark:border-zinc-800 bg-white dark:bg-black hover:border-blue-400 dark:hover:border-blue-600'
                }`}
              >
                <div>
                  <p className="text-xs font-bold text-zinc-950 dark:text-white">
                    {t(language, 'langEnglishTitle')}
                  </p>
                  <p className="text-[11px] text-zinc-600 dark:text-zinc-400 mt-1">
                    {t(language, 'langEnglishDesc')}
                  </p>
                </div>
                {language === 'en' && (
                  <span className="w-5 h-5 rounded-[2px] bg-blue-600 text-white inline-flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3" />
                  </span>
                )}
              </button>

              <button
                type="button"
                onClick={() => onChangeLanguage('am')}
                aria-pressed={language === 'am'}
                className={`text-left p-3.5 rounded-xl border transition-colors cursor-pointer flex items-start justify-between gap-3 ${
                  language === 'am'
                    ? 'border-blue-600 dark:border-blue-500 bg-blue-50 dark:bg-blue-950/35'
                    : 'border-zinc-200 dark:border-zinc-800 bg-white dark:bg-black hover:border-blue-400 dark:hover:border-blue-600'
                }`}
              >
                <div>
                  <p className="text-xs font-bold text-zinc-950 dark:text-white">
                    {t(language, 'langAmharicTitle')}
                  </p>
                  <p className="text-[11px] text-zinc-600 dark:text-zinc-400 mt-1">
                    {t(language, 'langAmharicDesc')}
                  </p>
                </div>
                {language === 'am' && (
                  <span className="w-5 h-5 rounded-[2px] bg-blue-600 text-white inline-flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3" />
                  </span>
                )}
              </button>
            </div>
          </section>

          {/* 3. Sidebar Layout Preference */}
          <section className="space-y-3 pt-4 border-t border-zinc-200 dark:border-zinc-800">
            <div>
              <h3 className="font-display font-bold text-sm text-zinc-950 dark:text-white flex items-center gap-2">
                <PanelLeft className="w-4 h-4 text-zinc-500 dark:text-zinc-400" />
                <span>{t(language, 'layoutHeading')}</span>
              </h3>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-0.5">
                {t(language, 'layoutDesc')}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => onToggleSidebarCollapsed(false)}
                aria-pressed={!sidebarCollapsed}
                className={`p-3 rounded-xl border text-left text-xs font-semibold flex items-center justify-between cursor-pointer ${
                  !sidebarCollapsed
                    ? 'border-blue-600 dark:border-blue-500 bg-blue-50 dark:bg-blue-950/35 text-blue-700 dark:text-blue-300'
                    : 'border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400'
                }`}
              >
                <span className="inline-flex items-center gap-2">
                  <PanelLeft className="w-4 h-4" />
                  <span>{t(language, 'sidebarExpandedLabel')}</span>
                </span>
                {!sidebarCollapsed && <Check className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />}
              </button>

              <button
                type="button"
                onClick={() => onToggleSidebarCollapsed(true)}
                aria-pressed={sidebarCollapsed}
                className={`p-3 rounded-xl border text-left text-xs font-semibold flex items-center justify-between cursor-pointer ${
                  sidebarCollapsed
                    ? 'border-blue-600 dark:border-blue-500 bg-blue-50 dark:bg-blue-950/35 text-blue-700 dark:text-blue-300'
                    : 'border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400'
                }`}
              >
                <span className="inline-flex items-center gap-2">
                  <PanelLeftClose className="w-4 h-4" />
                  <span>{t(language, 'sidebarCollapsedLabel')}</span>
                </span>
                {sidebarCollapsed && <Check className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />}
              </button>
            </div>
          </section>

          {/* 4. Signed-in Account Summary */}
          {user && (
            <section className="pt-4 border-t border-zinc-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <UserAvatar
                  src={user.avatarUrl}
                  name={user.name}
                  initials={user.avatarInitials}
                  size="sm"
                />
                <div className="min-w-0">
                  <p className="text-xs font-bold text-zinc-950 dark:text-white truncate">
                    {user.name}
                  </p>
                  <p className="text-[11px] text-zinc-600 dark:text-zinc-400 truncate">
                    {user.handle} · {userUni ? getUniversityDisplayName(userUni, language) : ''}
                  </p>
                </div>
              </div>
              {onOpenProfile && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenProfile();
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-xl border border-zinc-300 dark:border-zinc-700 text-zinc-900 dark:text-white hover:bg-zinc-100 dark:hover:bg-zinc-900 cursor-pointer"
                >
                  <UserCheck className="w-3.5 h-3.5" />
                  <span>{user.role === 'vendor' ? t(language, 'verifiedVendor') : t(language, 'verifiedStudent')}</span>
                </button>
              )}
            </section>
          )}
        </div>

        {/* Footer */}
        <div className="px-5 py-3.5 border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-black flex items-center justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 text-xs font-bold rounded-xl bg-blue-600 text-white hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 cursor-pointer"
          >
            {t(language, 'doneButton')}
          </button>
        </div>
      </div>
    </div>
  );
};
