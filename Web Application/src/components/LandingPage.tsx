import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  CheckCircle2,
  ChevronRight,
  Compass,
  GraduationCap,
  MapPin,
  MessageSquare,
  Search,
  Settings,
  ShoppingBag,
  Smartphone,
  Star,
  Users,
  Zap,
} from 'lucide-react';
import { ETHIOPIAN_UNIVERSITIES, HERO_CAMPUS_IMAGE } from '../data/seedData';
import { getUniversityDisplayName, t } from '../i18n/translations';
import { AppLanguage, AuthTab, WorkspaceMode } from '../types/campus';
import { BrandLogo } from './BrandLogo';

interface LandingPageProps {
  language: AppLanguage;
  onOpenAuth: (tab: AuthTab) => void;
  onDemoLogin: (mode?: WorkspaceMode) => void;
  onOpenDesignSystem: () => void;
  onOpenSettings: () => void;
}

const STATS = [
  { value: '28+', label: 'Universities' },
  { value: '3-in-1', label: 'Platforms' },
  { value: '0 ETB', label: 'Student listing fee' },
  { value: '100%', label: 'Verified handover' },
];

const FEATURES = [
  {
    icon: Users,
    color: 'blue',
    mode: 'social' as WorkspaceMode,
    num: '01',
    title: 'Campus Social',
    subtitle: 'Stay connected across every faculty',
    description:
      'University feeds filtered by campus, student communities, internship boards, direct peer messaging and voice/video calls — all in one place.',
    tags: ['Feed', 'Communities', 'Connect', 'Internships', 'Messages'],
    cta: 'Explore Social',
    ctaKey: 'exploreSocial' as const,
    wide: true,
  },
  {
    icon: ShoppingBag,
    color: 'teal',
    mode: 'marketplace' as WorkspaceMode,
    num: '02',
    title: 'Campus Market',
    subtitle: 'Buy & sell within your university',
    description:
      'Student P2P listings and verified campus storefronts. Textbooks, electronics, dorm gear — all priced in ETB.',
    tags: ['P2P Listings', 'Vendor Shops', 'ETB Pricing'],
    cta: 'Explore Market',
    ctaKey: 'exploreMarketplace' as const,
    wide: false,
  },
  {
    icon: Compass,
    color: 'amber',
    mode: 'lostfound' as WorkspaceMode,
    num: '03',
    title: 'Lost & Found Radar',
    subtitle: 'Campus zone tracking with verified handover',
    description:
      'Photo-verified reports, campus zone pins, and 6-character return codes so items get back to their owners.',
    tags: ['Zone Pins', 'Photo Reports', 'Return Codes'],
    cta: 'Explore Radar',
    ctaKey: 'exploreLostFound' as const,
    wide: false,
  },
];

const colorMap = {
  blue:  { dot: 'bg-blue-500',  badge: 'bg-blue-50 dark:bg-blue-950/50 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-800',  btn: 'text-blue-600 dark:text-blue-400',  iconBg: 'bg-blue-600' },
  teal:  { dot: 'bg-teal-500',  badge: 'bg-teal-50 dark:bg-teal-950/50 text-teal-700 dark:text-teal-300 border-teal-200 dark:border-teal-800',  btn: 'text-teal-600 dark:text-teal-400',  iconBg: 'bg-teal-600' },
  amber: { dot: 'bg-amber-500', badge: 'bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800', btn: 'text-amber-600 dark:text-amber-400', iconBg: 'bg-amber-500' },
};

export const LandingPage: React.FC<LandingPageProps> = ({
  language,
  onOpenAuth,
  onDemoLogin,
  onOpenDesignSystem,
  onOpenSettings,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 flex flex-col overflow-x-hidden">

      {/* ── Navbar ───────────────────────────────────────── */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-white/90 dark:bg-zinc-950/90 backdrop-blur-xl shadow-sm shadow-zinc-200/60 dark:shadow-black/40 border-b border-zinc-200/80 dark:border-zinc-800/80'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
          <a href="#top" className="shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-lg">
            <BrandLogo />
          </a>

          <nav className="hidden md:flex items-center gap-1">
            {[
              { label: 'Platforms', href: '#features' },
              { label: 'Universities', href: '#universities' },
              { label: 'Mobile UI', action: onOpenDesignSystem },
            ].map((item) =>
              item.href ? (
                <a
                  key={item.label}
                  href={item.href}
                  className="px-3.5 py-2 text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800/80 transition-all"
                >
                  {item.label}
                </a>
              ) : (
                <button
                  key={item.label}
                  type="button"
                  onClick={item.action}
                  className="px-3.5 py-2 text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800/80 transition-all cursor-pointer"
                >
                  {item.label}
                </button>
              )
            )}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenSettings}
              aria-label="Settings"
              className="p-2 rounded-lg text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-all cursor-pointer"
            >
              <Settings className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onOpenAuth('login')}
              className="px-4 py-2 text-sm font-medium text-zinc-700 dark:text-zinc-200 border border-zinc-300 dark:border-zinc-700 rounded-xl hover:border-zinc-500 dark:hover:border-zinc-500 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-all cursor-pointer"
            >
              Sign in
            </button>
            <button
              type="button"
              onClick={() => onDemoLogin('social')}
              className="px-4 py-2 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-xl shadow-sm shadow-blue-600/30 transition-all cursor-pointer"
            >
              Try Demo
            </button>
          </div>
        </div>
      </header>

      <main id="top" className="flex-1">

        {/* ── Hero ─────────────────────────────────────────── */}
        <section ref={heroRef} className="relative overflow-hidden pt-16 pb-24 lg:pt-24 lg:pb-32">
          {/* Background gradient blobs */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            <div className="absolute -top-32 -left-32 w-[600px] h-[600px] rounded-full bg-blue-500/8 dark:bg-blue-500/5 blur-3xl" />
            <div className="absolute top-0 right-0 w-[500px] h-[400px] rounded-full bg-violet-500/6 dark:bg-violet-500/4 blur-3xl" />
            <div className="absolute bottom-0 left-1/2 w-[400px] h-[300px] -translate-x-1/2 rounded-full bg-teal-500/6 dark:bg-teal-500/4 blur-3xl" />
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Eyebrow pill */}
            <div className="flex justify-center mb-8">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800/70 rounded-full text-xs font-semibold text-blue-700 dark:text-blue-300">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
                Built exclusively for Ethiopian universities
              </span>
            </div>

            <div className="text-center max-w-4xl mx-auto mb-12">
              <h1 className="font-display font-bold tracking-tight text-zinc-950 dark:text-white leading-[1.06] mb-6"
                  style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)' }}>
                The campus platform{' '}
                <span className="relative inline-block">
                  <span className="bg-gradient-to-r from-blue-600 via-blue-500 to-violet-600 bg-clip-text text-transparent">
                    Ethiopian students
                  </span>
                </span>{' '}
                actually need
              </h1>
              <p className="text-lg sm:text-xl text-zinc-500 dark:text-zinc-400 leading-relaxed max-w-2xl mx-auto mb-10">
                Social feed, campus marketplace and lost &amp; found — three powerful platforms, one unified experience, built for all 28 Ethiopian universities.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => onDemoLogin('social')}
                  className="inline-flex items-center gap-2 px-7 py-3.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-2xl shadow-lg shadow-blue-600/25 transition-all cursor-pointer hover:scale-[1.02] active:scale-[0.98]"
                >
                  Explore the Demo
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onOpenAuth('register')}
                  className="inline-flex items-center gap-2 px-7 py-3.5 text-sm font-semibold text-zinc-700 dark:text-zinc-200 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-2xl shadow-sm hover:border-zinc-400 dark:hover:border-zinc-600 transition-all cursor-pointer hover:scale-[1.02] active:scale-[0.98]"
                >
                  Create Account
                </button>
              </div>
            </div>

            {/* Hero image */}
            <div className="relative mx-auto max-w-5xl">
              <div className="relative rounded-2xl overflow-hidden border border-zinc-200/80 dark:border-zinc-700/80 shadow-2xl shadow-zinc-900/10 dark:shadow-black/50">
                <img
                  src={HERO_CAMPUS_IMAGE}
                  alt="Ethiopian university campus"
                  className="w-full h-64 sm:h-80 lg:h-[420px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-zinc-950/20 to-transparent" />

                {/* Floating mode badges */}
                <div className="absolute bottom-6 left-6 right-6 flex flex-wrap gap-3">
                  {[
                    { icon: Users, label: 'Social Feed', color: 'bg-blue-600' },
                    { icon: ShoppingBag, label: 'Campus Market', color: 'bg-teal-600' },
                    { icon: Compass, label: 'Lost & Found', color: 'bg-amber-500' },
                  ].map(({ icon: Icon, label, color }) => (
                    <span key={label} className="inline-flex items-center gap-2 px-3.5 py-2 bg-white/15 backdrop-blur-md border border-white/20 rounded-xl text-white text-xs font-semibold">
                      <span className={`w-5 h-5 ${color} rounded-lg flex items-center justify-center`}>
                        <Icon className="w-3 h-3" />
                      </span>
                      {label}
                    </span>
                  ))}
                </div>
              </div>

              {/* Floating stat cards */}
              <div className="absolute -top-4 -right-4 hidden lg:block">
                <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-2xl shadow-xl p-4 w-44">
                  <div className="flex items-center gap-2 mb-1">
                    <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                    <span className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">Top rated</span>
                  </div>
                  <p className="text-2xl font-bold font-display text-zinc-950 dark:text-white">28+</p>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">Universities covered</p>
                </div>
              </div>
              <div className="absolute -bottom-4 -left-4 hidden lg:block">
                <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-2xl shadow-xl p-4 w-48">
                  <div className="flex items-center gap-2 mb-1">
                    <Zap className="w-4 h-4 text-blue-500" />
                    <span className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">Free for students</span>
                  </div>
                  <p className="text-2xl font-bold font-display text-zinc-950 dark:text-white">0 ETB</p>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">Listing fee for P2P</p>
                </div>
              </div>
            </div>

            {/* Stats row */}
            <div className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 max-w-3xl mx-auto">
              {STATS.map(({ value, label }) => (
                <div key={label} className="text-center p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-900/60 border border-zinc-200/80 dark:border-zinc-800/80">
                  <p className="font-display font-bold text-2xl text-zinc-950 dark:text-white tabular-nums">{value}</p>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 leading-snug">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Features ─────────────────────────────────────── */}
        <section id="features" className="py-20 lg:py-28 bg-zinc-50/80 dark:bg-zinc-900/40 border-y border-zinc-200 dark:border-zinc-800/60">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="inline-block px-3 py-1 text-xs font-semibold text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800/60 rounded-full mb-4">
                Three platforms, one login
              </span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-zinc-950 dark:text-white tracking-tight mb-4">
                Everything a campus student needs
              </h2>
              <p className="text-zinc-500 dark:text-zinc-400 text-lg">
                Switch between platforms instantly — no separate apps, no extra accounts.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              {/* Large card */}
              {FEATURES.filter(f => f.wide).map((feature) => {
                const Icon = feature.icon;
                const c = colorMap[feature.color as keyof typeof colorMap];
                return (
                  <div
                    key={feature.num}
                    className="lg:col-span-7 group relative bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl overflow-hidden hover:border-zinc-300 dark:hover:border-zinc-700 hover:shadow-xl dark:hover:shadow-black/30 transition-all duration-300"
                  >
                    <div className="p-8 sm:p-10 flex flex-col h-full">
                      <div className="flex items-start justify-between mb-6">
                        <div className={`w-12 h-12 ${c.iconBg} rounded-2xl flex items-center justify-center shadow-lg`}>
                          <Icon className="w-6 h-6 text-white" />
                        </div>
                        <span className="text-xs font-mono font-bold text-zinc-400 dark:text-zinc-500">{feature.num}</span>
                      </div>
                      <div className="flex-1">
                        <h3 className="font-display font-bold text-2xl text-zinc-950 dark:text-white mb-1">{feature.title}</h3>
                        <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400 mb-4">{feature.subtitle}</p>
                        <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed mb-6">{feature.description}</p>
                        <div className="flex flex-wrap gap-2 mb-8">
                          {feature.tags.map((tag) => (
                            <span key={tag} className={`px-2.5 py-1 text-xs font-semibold rounded-lg border ${c.badge}`}>{tag}</span>
                          ))}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => onDemoLogin(feature.mode)}
                        className={`self-start inline-flex items-center gap-2 text-sm font-bold ${c.btn} hover:underline underline-offset-4 cursor-pointer group-hover:gap-3 transition-all`}
                      >
                        {feature.cta}
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}

              {/* Small cards */}
              <div className="lg:col-span-5 flex flex-col gap-5">
                {FEATURES.filter(f => !f.wide).map((feature) => {
                  const Icon = feature.icon;
                  const c = colorMap[feature.color as keyof typeof colorMap];
                  return (
                    <div
                      key={feature.num}
                      className="group flex-1 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl overflow-hidden hover:border-zinc-300 dark:hover:border-zinc-700 hover:shadow-xl dark:hover:shadow-black/30 transition-all duration-300"
                    >
                      <div className="p-7 flex flex-col h-full">
                        <div className="flex items-start justify-between mb-5">
                          <div className={`w-10 h-10 ${c.iconBg} rounded-xl flex items-center justify-center shadow-md`}>
                            <Icon className="w-5 h-5 text-white" />
                          </div>
                          <span className="text-xs font-mono font-bold text-zinc-400 dark:text-zinc-500">{feature.num}</span>
                        </div>
                        <h3 className="font-display font-bold text-xl text-zinc-950 dark:text-white mb-1">{feature.title}</h3>
                        <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-3">{feature.subtitle}</p>
                        <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed mb-5 flex-1">{feature.description}</p>
                        <div className="flex flex-wrap gap-1.5 mb-5">
                          {feature.tags.map((tag) => (
                            <span key={tag} className={`px-2 py-0.5 text-[11px] font-semibold rounded-md border ${c.badge}`}>{tag}</span>
                          ))}
                        </div>
                        <button
                          type="button"
                          onClick={() => onDemoLogin(feature.mode)}
                          className={`self-start inline-flex items-center gap-1.5 text-sm font-bold ${c.btn} hover:underline underline-offset-4 cursor-pointer`}
                        >
                          {feature.cta}
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* ── Why CampusLink ───────────────────────────────── */}
        <section className="py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <span className="inline-block px-3 py-1 text-xs font-semibold text-violet-700 dark:text-violet-300 bg-violet-50 dark:bg-violet-950/60 border border-violet-200 dark:border-violet-800/60 rounded-full mb-5">
                  Why CampusLink?
                </span>
                <h2 className="font-display font-bold text-3xl sm:text-4xl text-zinc-950 dark:text-white tracking-tight mb-6">
                  Designed for the Ethiopian campus experience
                </h2>
                <p className="text-zinc-500 dark:text-zinc-400 text-lg leading-relaxed mb-8">
                  Other platforms weren't built with Ethiopian students in mind. CampusLink speaks your language, prices in Birr, and understands your campus layout.
                </p>
                <div className="space-y-4">
                  {[
                    { icon: GraduationCap, text: 'Verified university email login — no fake accounts' },
                    { icon: MapPin, text: 'Campus zone mapping for every university gate' },
                    { icon: BookOpen, text: 'Amharic & English bilingual interface' },
                    { icon: Briefcase, text: 'Ethiopian internship & job opportunities board' },
                    { icon: Smartphone, text: 'Mobile-first design with 44px touch targets' },
                    { icon: CheckCircle2, text: '6-character secure handover codes for lost items' },
                  ].map(({ icon: Icon, text }) => (
                    <div key={text} className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-xl bg-blue-50 dark:bg-blue-950/60 flex items-center justify-center shrink-0 mt-0.5">
                        <Icon className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                      </div>
                      <p className="text-zinc-700 dark:text-zinc-300 text-sm leading-relaxed pt-1.5">{text}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: 'Dark & Light modes', sub: 'System-aware theming', icon: Smartphone, accent: 'blue' },
                  { label: 'Bilingual UI', sub: 'English & አማርኛ', icon: MessageSquare, accent: 'violet' },
                  { label: 'Instant switcher', sub: 'Jump between 3 platforms', icon: Zap, accent: 'teal' },
                  { label: 'ETB Pricing', sub: 'All prices in Birr', icon: ShoppingBag, accent: 'amber' },
                  { label: 'P2P Messaging', sub: 'Chat & video calls', icon: Users, accent: 'blue' },
                  { label: 'Smart search', sub: 'Filter by university', icon: Search, accent: 'teal' },
                ].map(({ label, sub, icon: Icon, accent }) => {
                  const accents: Record<string, string> = {
                    blue: 'bg-blue-50 dark:bg-blue-950/40 border-blue-100 dark:border-blue-900/60 text-blue-600 dark:text-blue-400',
                    violet: 'bg-violet-50 dark:bg-violet-950/40 border-violet-100 dark:border-violet-900/60 text-violet-600 dark:text-violet-400',
                    teal: 'bg-teal-50 dark:bg-teal-950/40 border-teal-100 dark:border-teal-900/60 text-teal-600 dark:text-teal-400',
                    amber: 'bg-amber-50 dark:bg-amber-950/40 border-amber-100 dark:border-amber-900/60 text-amber-600 dark:text-amber-400',
                  };
                  return (
                    <div key={label} className="p-5 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl hover:shadow-md dark:hover:shadow-black/20 transition-all">
                      <div className={`w-9 h-9 rounded-xl border flex items-center justify-center mb-3 ${accents[accent]}`}>
                        <Icon className="w-4 h-4" />
                      </div>
                      <p className="text-sm font-bold text-zinc-900 dark:text-white">{label}</p>
                      <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">{sub}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* ── Universities ─────────────────────────────────── */}
        <section id="universities" className="py-20 lg:py-28 bg-zinc-50/80 dark:bg-zinc-900/40 border-y border-zinc-200 dark:border-zinc-800/60">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="inline-block px-3 py-1 text-xs font-semibold text-teal-700 dark:text-teal-300 bg-teal-50 dark:bg-teal-950/60 border border-teal-200 dark:border-teal-800/60 rounded-full mb-4">
                {ETHIOPIAN_UNIVERSITIES.length} universities
              </span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-zinc-950 dark:text-white tracking-tight mb-4">
                Every major Ethiopian university
              </h2>
              <p className="text-zinc-500 dark:text-zinc-400">
                All content is segmented by university. See only what's relevant to your campus.
              </p>
            </div>

            <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar -mx-4 px-4">
              {ETHIOPIAN_UNIVERSITIES.map((uni) => (
                <button
                  key={uni.id}
                  type="button"
                  onClick={() => onDemoLogin('social')}
                  className="shrink-0 w-52 text-left bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-5 hover:border-blue-300 dark:hover:border-blue-700 hover:shadow-lg dark:hover:shadow-black/30 transition-all duration-200 cursor-pointer group"
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-display font-bold text-lg text-zinc-950 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      {uni.shortName}
                    </span>
                    <span className="w-2 h-2 rounded-full bg-green-400" />
                  </div>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-snug mb-3 line-clamp-2">
                    {getUniversityDisplayName(uni, language)}
                  </p>
                  <div className="flex items-center gap-1 text-xs text-zinc-400 dark:text-zinc-500">
                    <MapPin className="w-3 h-3 shrink-0" />
                    <span className="truncate">{uni.city}</span>
                  </div>
                </button>
              ))}
            </div>

            <div className="mt-10 flex justify-center">
              <button
                type="button"
                onClick={() => onDemoLogin('social')}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-2xl shadow-sm shadow-blue-600/25 transition-all cursor-pointer"
              >
                Browse All Universities
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </section>

        {/* ── CTA ──────────────────────────────────────────── */}
        <section className="py-20 lg:py-32">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="relative p-10 sm:p-16 rounded-3xl bg-gradient-to-br from-blue-600 via-blue-700 to-violet-700 shadow-2xl shadow-blue-900/30 overflow-hidden">
              <div className="absolute inset-0 opacity-20">
                <div className="absolute top-0 left-0 w-96 h-96 rounded-full bg-white/20 blur-3xl -translate-x-1/2 -translate-y-1/2" />
                <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-white/10 blur-3xl translate-x-1/4 translate-y-1/4" />
              </div>
              <div className="relative">
                <h2 className="font-display font-bold text-3xl sm:text-4xl text-white mb-4 tracking-tight">
                  Ready to join your campus?
                </h2>
                <p className="text-blue-100 text-lg mb-8 max-w-xl mx-auto">
                  Sign up with your university email and connect with thousands of Ethiopian students today.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-4">
                  <button
                    type="button"
                    onClick={() => onOpenAuth('register')}
                    className="px-8 py-3.5 text-sm font-bold text-blue-600 bg-white hover:bg-blue-50 rounded-2xl shadow-lg shadow-black/20 transition-all cursor-pointer hover:scale-[1.02]"
                  >
                    Create Free Account
                  </button>
                  <button
                    type="button"
                    onClick={() => onDemoLogin('social')}
                    className="px-8 py-3.5 text-sm font-bold text-white border-2 border-white/40 hover:border-white/70 hover:bg-white/10 rounded-2xl transition-all cursor-pointer"
                  >
                    Try Demo First
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ── Footer ───────────────────────────────────────── */}
      <footer className="bg-zinc-50 dark:bg-zinc-900/60 border-t border-zinc-200 dark:border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <BrandLogo size="sm" />
              <span className="text-xs text-zinc-400 dark:text-zinc-500">
                Built for Ethiopian students · Social, Market & Radar
              </span>
            </div>
            <div className="flex items-center gap-6 text-sm text-zinc-500 dark:text-zinc-400">
              <button type="button" onClick={onOpenSettings} className="hover:text-zinc-900 dark:hover:text-white transition-colors cursor-pointer">Settings</button>
              <button type="button" onClick={() => onOpenAuth('login')} className="hover:text-zinc-900 dark:hover:text-white transition-colors cursor-pointer">Sign in</button>
              <button type="button" onClick={() => onOpenAuth('register')} className="hover:text-zinc-900 dark:hover:text-white transition-colors cursor-pointer">Register</button>
              <button type="button" onClick={onOpenDesignSystem} className="hover:text-zinc-900 dark:hover:text-white transition-colors cursor-pointer">Mobile UI</button>
            </div>
          </div>
          <div className="mt-8 pt-6 border-t border-zinc-200 dark:border-zinc-800 text-center text-xs text-zinc-400 dark:text-zinc-500">
            © 2026 CampusLink · Ethiopia's campus super-platform
          </div>
        </div>
      </footer>
    </div>
  );
};
