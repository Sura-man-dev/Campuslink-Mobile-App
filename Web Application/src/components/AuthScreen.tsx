import React, { useRef, useState } from 'react';
import {
  ArrowLeft,
  Building2,
  Camera,
  CheckCircle2,
  Eye,
  EyeOff,
  GraduationCap,
  Settings,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { AVATAR_SELAMAWIT, DEMO_USERS, ETHIOPIAN_UNIVERSITIES } from '../data/seedData';
import { getUniversityDisplayName, t } from '../i18n/translations';
import { AccountRole, AppLanguage, AuthTab, UserProfile } from '../types/campus';
import { validateAuthForm } from '../utils/campusLogic';
import { BrandLogo } from './BrandLogo';
import { UserAvatar } from './UserAvatar';

interface AuthScreenProps {
  language: AppLanguage;
  initialTab: AuthTab;
  onBackToLanding: () => void;
  onOpenSettings: () => void;
  onAuthenticated: (user: UserProfile) => void;
}

export const AuthScreen: React.FC<AuthScreenProps> = ({
  language,
  initialTab,
  onBackToLanding,
  onOpenSettings,
  onAuthenticated,
}) => {
  const [tab, setTab] = useState<AuthTab>(initialTab);
  const [role, setRole] = useState<AccountRole>('student');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [universityId, setUniversityId] = useState('aau');
  const [studentOrLicenseId, setStudentOrLicenseId] = useState('');
  const [departmentOrCategory, setDepartmentOrCategory] = useState('');
  const [avatarUrl, setAvatarUrl] = useState<string>(AVATAR_SELAMAWIT);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleAvatarUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setAvatarUrl(URL.createObjectURL(file));
    e.target.value = '';
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateAuthForm({ tab, role, fullName, email, password, universityId, studentOrLicenseId });
    if (!validation.valid) {
      setErrors(validation.errors as Record<string, string>);
      return;
    }
    setErrors({});
    const uni = ETHIOPIAN_UNIVERSITIES.find((u) => u.id === universityId) ?? ETHIOPIAN_UNIVERSITIES[0];

    if (tab === 'login') {
      const normalizedName =
        email.split('@')[0]?.replace(/[._-]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()) || 'Campus Member';
      onAuthenticated({
        id: `user-${Date.now()}`,
        name: normalizedName,
        handle: `@${email.split('@')[0]?.toLowerCase() || 'campus_user'}`,
        email: email.trim(),
        role,
        universityId: uni.id,
        departmentOrCategory: role === 'vendor' ? 'Campus Business Partner' : `${uni.shortName} Student`,
        studentOrLicenseId: role === 'vendor' ? 'ET-VERIFIED' : `${uni.shortName}/ID/2026`,
        verified: true,
        avatarInitials: normalizedName.slice(0, 2).toUpperCase(),
        avatarUrl,
        bio: `Active member at ${uni.name}.`,
      });
      return;
    }

    const initials = fullName.trim().split(/\s+/).map((p) => p[0]).join('').slice(0, 2).toUpperCase();
    onAuthenticated({
      id: `user-${Date.now()}`,
      name: fullName.trim(),
      handle: `@${fullName.trim().toLowerCase().replace(/[^a-z0-9]/g, '_').slice(0, 14)}`,
      email: email.trim(),
      role,
      universityId: uni.id,
      departmentOrCategory: departmentOrCategory.trim() || (role === 'vendor' ? 'Verified Campus Shop' : 'Undergraduate Studies'),
      studentOrLicenseId: studentOrLicenseId.trim().toUpperCase(),
      verified: true,
      avatarInitials: initials || 'CL',
      avatarUrl,
      bio: role === 'vendor' ? `Serving ${uni.name} students.` : `Student at ${uni.name}.`,
    });
  };

  const inputCls = (err?: string) =>
    `w-full px-4 py-3 text-sm bg-white dark:bg-zinc-900/60 text-zinc-950 dark:text-white
     border rounded-xl focus:outline-none focus:ring-2 transition-all duration-150
     placeholder:text-zinc-400 dark:placeholder:text-zinc-500
     ${err
       ? 'border-red-400 dark:border-red-600 focus:ring-red-400/30 focus:border-red-400'
       : 'border-zinc-200 dark:border-zinc-700 focus:ring-blue-500/30 focus:border-blue-500'
     }`;

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-950 dark:text-zinc-100 flex flex-col">

      {/* Header */}
      <header className="bg-white/80 dark:bg-zinc-900/80 backdrop-blur-xl border-b border-zinc-200 dark:border-zinc-800 px-4 sm:px-8 h-16 flex items-center justify-between sticky top-0 z-30">
        <button
          type="button"
          onClick={onBackToLanding}
          className="inline-flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-all cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span className="hidden sm:inline">Back</span>
        </button>
        <BrandLogo />
        <button
          type="button"
          onClick={onOpenSettings}
          aria-label="Settings"
          className="p-2 rounded-xl text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-all cursor-pointer"
        >
          <Settings className="w-4 h-4" />
        </button>
      </header>

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-10 grid grid-cols-1 lg:grid-cols-5 gap-6 items-start">

        {/* Left: Demo panel */}
        <aside className="lg:col-span-2 space-y-4">
          <div className="bg-gradient-to-br from-blue-600 to-violet-700 rounded-2xl p-6 text-white shadow-xl shadow-blue-600/20">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-4 h-4 text-blue-200" />
              <span className="text-xs font-semibold text-blue-100 uppercase tracking-wider">Instant Demo</span>
            </div>
            <h2 className="font-display font-bold text-xl mb-2">Skip the form</h2>
            <p className="text-blue-100 text-sm leading-relaxed mb-5">
              Jump straight into the platform with a demo account — no email needed.
            </p>
            <div className="space-y-3">
              {[
                { user: DEMO_USERS.student, label: 'Demo Student', sub: 'Selamawit · AAU · Software Eng.' },
                { user: DEMO_USERS.vendor,  label: 'Demo Vendor',  sub: 'Abay Tech & Repair · Campus Partner' },
              ].map(({ user, label, sub }) => (
                <button
                  key={user.id}
                  type="button"
                  onClick={() => onAuthenticated(user)}
                  className="w-full text-left p-3.5 rounded-xl bg-white/15 hover:bg-white/25 border border-white/20 hover:border-white/40 transition-all cursor-pointer group"
                >
                  <div className="flex items-center gap-3">
                    <UserAvatar src={user.avatarUrl} name={user.name} initials={user.avatarInitials} size="sm" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-bold text-white truncate">{label}</p>
                      <p className="text-xs text-blue-100 truncate">{sub}</p>
                    </div>
                    <span className="text-xs font-bold text-blue-200 group-hover:text-white transition-colors shrink-0">
                      Enter →
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Features list */}
          <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-5">
            <p className="text-xs font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-4">What you get</p>
            <div className="space-y-3">
              {[
                'University-filtered social feed',
                'Campus marketplace in ETB',
                'Lost & Found radar board',
                'Peer messaging & calls',
                'Communities & internships',
              ].map((item) => (
                <div key={item} className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-green-500 shrink-0" />
                  <span className="text-sm text-zinc-600 dark:text-zinc-400">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </aside>

        {/* Right: Auth form */}
        <section className="lg:col-span-3 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 sm:p-8 shadow-sm">
          {/* Tab switcher */}
          <div className="flex p-1 bg-zinc-100 dark:bg-zinc-800 rounded-xl mb-7">
            {(['login', 'register'] as const).map((t_) => (
              <button
                key={t_}
                type="button"
                onClick={() => { setTab(t_); setErrors({}); }}
                className={`flex-1 py-2.5 text-sm font-semibold rounded-lg transition-all cursor-pointer ${
                  tab === t_
                    ? 'bg-white dark:bg-zinc-700 text-zinc-950 dark:text-white shadow-sm'
                    : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-300'
                }`}
              >
                {t_ === 'login' ? 'Sign In' : 'Create Account'}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            {/* Account type */}
            <div>
              <label className="block text-xs font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-2">
                Account Type
              </label>
              <div className="grid grid-cols-2 gap-3">
                {([
                  { v: 'student', Icon: GraduationCap, label: 'Student', sub: 'University email' },
                  { v: 'vendor',  Icon: Building2,     label: 'Vendor',  sub: 'Business / Shop' },
                ] as const).map(({ v, Icon, label, sub }) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => setRole(v)}
                    className={`flex items-center gap-3 p-4 rounded-xl border-2 text-left transition-all cursor-pointer ${
                      role === v
                        ? 'border-blue-500 bg-blue-50 dark:bg-blue-950/40'
                        : 'border-zinc-200 dark:border-zinc-700 hover:border-zinc-300 dark:hover:border-zinc-600'
                    }`}
                  >
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                      role === v ? 'bg-blue-600 text-white' : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-500'
                    }`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-zinc-900 dark:text-white">{label}</p>
                      <p className="text-xs text-zinc-500 dark:text-zinc-400">{sub}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Register-only: avatar + name + dept */}
            {tab === 'register' && (
              <>
                {/* Avatar upload */}
                <div className="flex items-center gap-4 p-4 bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200 dark:border-zinc-700 rounded-xl">
                  <div className="relative shrink-0">
                    <UserAvatar src={avatarUrl} name={fullName || 'You'} size="lg" />
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="absolute -bottom-1 -right-1 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center hover:bg-blue-500 transition-colors cursor-pointer shadow-sm"
                    >
                      <Camera className="w-3 h-3" />
                    </button>
                  </div>
                  <input ref={fileInputRef} type="file" accept="image/*" onChange={handleAvatarUpload} className="hidden" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-zinc-900 dark:text-white">Profile Photo</p>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">Upload a portrait so peers recognize you</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="auth-fullname" className="block text-sm font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5">
                      {role === 'vendor' ? 'Shop / Company Name' : 'Full Name'}
                    </label>
                    <input
                      id="auth-fullname"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder={role === 'vendor' ? 'e.g. Nile Print Studio' : 'e.g. Kidist Mekonnen'}
                      className={inputCls(errors.fullName)}
                    />
                    {errors.fullName && <p className="text-xs text-red-500 mt-1.5">{errors.fullName}</p>}
                  </div>
                  <div>
                    <label htmlFor="auth-dept" className="block text-sm font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5">
                      {role === 'vendor' ? 'Business Category' : 'Department & Year'}
                    </label>
                    <input
                      id="auth-dept"
                      type="text"
                      value={departmentOrCategory}
                      onChange={(e) => setDepartmentOrCategory(e.target.value)}
                      placeholder={role === 'vendor' ? 'e.g. Campus Tech' : 'e.g. CS · 3rd Year'}
                      className={inputCls()}
                    />
                  </div>
                </div>
              </>
            )}

            {/* University + Student ID row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className={tab === 'login' ? 'sm:col-span-2' : ''}>
                <label htmlFor="auth-university" className="block text-sm font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5">
                  Your University
                </label>
                <select
                  id="auth-university"
                  value={universityId}
                  onChange={(e) => setUniversityId(e.target.value)}
                  className={inputCls(errors.universityId)}
                >
                  {ETHIOPIAN_UNIVERSITIES.map((uni) => (
                    <option key={uni.id} value={uni.id}>
                      {uni.shortName} — {getUniversityDisplayName(uni, language)}
                    </option>
                  ))}
                </select>
                {errors.universityId && <p className="text-xs text-red-500 mt-1.5">{errors.universityId}</p>}
              </div>
              {tab === 'register' && (
                <div>
                  <label htmlFor="auth-id" className="block text-sm font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5">
                    {role === 'vendor' ? 'Trade License ID' : 'Student ID'}
                  </label>
                  <input
                    id="auth-id"
                    type="text"
                    value={studentOrLicenseId}
                    onChange={(e) => setStudentOrLicenseId(e.target.value)}
                    placeholder={role === 'vendor' ? 'ET-BL-AA-0492' : 'AAU/ETS/1428/14'}
                    className={inputCls(errors.studentOrLicenseId)}
                  />
                  {errors.studentOrLicenseId && <p className="text-xs text-red-500 mt-1.5">{errors.studentOrLicenseId}</p>}
                </div>
              )}
            </div>

            {/* Email */}
            <div>
              <label htmlFor="auth-email" className="block text-sm font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5">
                {role === 'vendor' ? 'Business Email' : 'University Email'}
              </label>
              <input
                id="auth-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={role === 'vendor' ? 'shop@campuspartner.et' : 'name@aau.edu.et'}
                className={inputCls(errors.email)}
              />
              {errors.email && <p className="text-xs text-red-500 mt-1.5">{errors.email}</p>}
            </div>

            {/* Password */}
            <div>
              <label htmlFor="auth-password" className="block text-sm font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5">
                Password
              </label>
              <div className="relative">
                <input
                  id="auth-password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Minimum 6 characters"
                  className={`${inputCls(errors.password)} pr-11`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 transition-colors cursor-pointer"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {errors.password && <p className="text-xs text-red-500 mt-1.5">{errors.password}</p>}
            </div>

            {/* Security note */}
            <div className="flex items-center gap-2 p-3 bg-zinc-50 dark:bg-zinc-800/50 rounded-xl border border-zinc-200 dark:border-zinc-700/60">
              <ShieldCheck className="w-4 h-4 text-green-500 shrink-0" />
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                {tab === 'login'
                  ? 'Your credentials are protected and never shared.'
                  : 'All student accounts require a valid university email to prevent fake profiles.'}
              </p>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full py-3.5 px-6 text-sm font-bold text-white bg-blue-600 hover:bg-blue-500 active:bg-blue-700 rounded-xl shadow-md shadow-blue-600/25 transition-all cursor-pointer hover:scale-[1.01] active:scale-[0.99]"
            >
              {tab === 'login' ? 'Sign In to CampusLink' : 'Create My Account'}
            </button>

            <p className="text-center text-xs text-zinc-500 dark:text-zinc-400">
              {tab === 'login' ? "Don't have an account? " : 'Already have an account? '}
              <button
                type="button"
                onClick={() => { setTab(tab === 'login' ? 'register' : 'login'); setErrors({}); }}
                className="text-blue-600 dark:text-blue-400 font-semibold hover:underline cursor-pointer"
              >
                {tab === 'login' ? 'Register here' : 'Sign in instead'}
              </button>
            </p>
          </form>
        </section>
      </main>
    </div>
  );
};
