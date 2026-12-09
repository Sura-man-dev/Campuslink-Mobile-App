import React, { useRef } from 'react';
import { Camera, LogOut, Settings, Smartphone, UserCheck, X } from 'lucide-react';
import { DEMO_USERS, ETHIOPIAN_UNIVERSITIES } from '../data/seedData';
import { getUniversityDisplayName, t } from '../i18n/translations';
import { AppLanguage, UserProfile } from '../types/campus';
import { UserAvatar } from './UserAvatar';

interface ProfileModalProps {
  open: boolean;
  language: AppLanguage;
  user: UserProfile;
  onSwitchPersona: (newUser: UserProfile) => void;
  onUpdateAvatar: (avatarUrl: string) => void;
  onOpenDesignSystem: () => void;
  onOpenSettings: () => void;
  onSignOut: () => void;
  onClose: () => void;
}

export const ProfileModal: React.FC<ProfileModalProps> = ({
  open,
  language,
  user,
  onSwitchPersona,
  onUpdateAvatar,
  onOpenDesignSystem,
  onOpenSettings,
  onSignOut,
  onClose,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!open) return null;

  const uni = ETHIOPIAN_UNIVERSITIES.find((u) => u.id === user.universityId);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    onUpdateAvatar(url);
    e.target.value = '';
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="CampusLink Profile"
      className="fixed inset-0 z-50 bg-black/60 dark:bg-black/80 backdrop-blur-[2px] flex items-center justify-center p-4"
    >
      <div className="bg-white dark:bg-zinc-900 rounded-2xl max-w-md w-full border border-zinc-200 dark:border-zinc-800 overflow-hidden shadow-2xl text-zinc-950 dark:text-white">
        <div className="bg-zinc-50 dark:bg-black px-5 py-3.5 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
          <h2 className="font-display font-bold text-base">My Campus Profile</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close profile modal"
            className="p-1.5 rounded-xl text-zinc-500 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white hover:bg-zinc-200 dark:hover:bg-zinc-900 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          <div className="flex items-center gap-4">
            <div className="relative">
              <UserAvatar
                src={user.avatarUrl}
                name={user.name}
                initials={user.avatarInitials}
                size="xl"
              />
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handlePhotoUpload}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                aria-label="Change profile picture"
                className="mt-1.5 w-full py-1 px-2 text-[11px] font-semibold bg-zinc-100 dark:bg-black text-zinc-900 dark:text-zinc-200 border border-zinc-300 dark:border-zinc-700 hover:border-zinc-400 dark:hover:border-zinc-500 rounded-xl inline-flex items-center justify-center gap-1 cursor-pointer"
              >
                <Camera className="w-3 h-3" aria-hidden="true" />
                <span>Photo</span>
              </button>
            </div>
            <div className="min-w-0">
              <p className="font-display font-bold text-lg text-zinc-950 dark:text-white truncate">
                {user.name}
              </p>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 truncate">
                {user.handle} · {uni?.shortName ?? 'Campus'} ·{' '}
                {user.role === 'vendor' ? t(language, 'verifiedVendor') : t(language, 'verifiedStudent')}
              </p>
              <p className="text-xs text-zinc-700 dark:text-zinc-300 mt-1.5 line-clamp-2">
                {user.bio}
              </p>
            </div>
          </div>

          <div className="bg-zinc-50 dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-xl p-3.5 space-y-2 text-xs">
            <div className="flex justify-between gap-2">
              <span className="text-zinc-500">University</span>
              <span className="font-semibold text-zinc-950 dark:text-white text-right">
                {uni ? getUniversityDisplayName(uni, language) : ''}
              </span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-zinc-500">Email</span>
              <span className="font-mono text-zinc-800 dark:text-zinc-200 text-right truncate">
                {user.email}
              </span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-zinc-500">ID / License</span>
              <span className="font-mono font-semibold text-zinc-950 dark:text-white">
                {user.studentOrLicenseId}
              </span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-zinc-500">Focus</span>
              <span className="font-medium text-zinc-800 dark:text-zinc-200 text-right">
                {user.departmentOrCategory}
              </span>
            </div>
          </div>

          <div>
            <p className="text-xs font-bold text-zinc-600 dark:text-zinc-400 mb-2">
              Quick Switch Demo Persona
            </p>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => {
                  onSwitchPersona(DEMO_USERS.student);
                  onClose();
                }}
                className={`p-3 rounded-xl border text-left text-xs cursor-pointer transition-colors ${
                  user.id === DEMO_USERS.student.id
                    ? 'border-blue-600 bg-blue-600 font-bold text-white'
                    : 'border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-black text-zinc-700 dark:text-zinc-300 hover:border-blue-400 dark:hover:border-blue-600'
                }`}
              >
                <UserCheck className="w-3.5 h-3.5 mb-1" />
                <span>Demo Student</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  onSwitchPersona(DEMO_USERS.vendor);
                  onClose();
                }}
                className={`p-3 rounded-xl border text-left text-xs cursor-pointer transition-colors ${
                  user.id === DEMO_USERS.vendor.id
                    ? 'border-blue-600 bg-blue-600 font-bold text-white'
                    : 'border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-black text-zinc-700 dark:text-zinc-300 hover:border-blue-400 dark:hover:border-blue-600'
                }`}
              >
                <UserCheck className="w-3.5 h-3.5 mb-1" />
                <span>Verified Company</span>
              </button>
            </div>
          </div>

          <div className="pt-3 border-t border-zinc-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenSettings();
                }}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-zinc-950 dark:text-white hover:underline cursor-pointer"
              >
                <Settings className="w-4 h-4" />
                <span>{t(language, 'settings')}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenDesignSystem();
                }}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-zinc-700 dark:text-zinc-300 hover:underline cursor-pointer"
              >
                <Smartphone className="w-4 h-4" />
                <span>{t(language, 'mobileUi')}</span>
              </button>
            </div>

            <button
              type="button"
              onClick={onSignOut}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold text-red-600 dark:text-red-400 bg-zinc-50 dark:bg-black border border-zinc-200 dark:border-zinc-800 hover:border-red-500 rounded-xl cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>{t(language, 'signOut')}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
