import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Calendar,
  CheckCircle2,
  Expand,
  Image as ImageIcon,
  KeyRound,
  MapPin,
  MessageCircle,
  Phone,
  Plus,
  Search,
  Settings,
  ShieldCheck,
  Tag,
  Video,
  X,
} from 'lucide-react';
import {
  CAMPUS_ZONES,
  ETHIOPIAN_UNIVERSITIES,
  PRODUCT_TEXTBOOKS_IMAGE,
} from '../data/seedData';
import { getUniversityDisplayName, t } from '../i18n/translations';
import {
  AppLanguage,
  LostFoundItem,
  LostFoundStatus,
  UserProfile,
} from '../types/campus';
import {
  filterLostFoundItems,
  formatEtb,
  validateLostFoundReport,
  verifyHandoverCode,
} from '../utils/campusLogic';
import { UniversityStrip } from './UniversityStrip';

interface LostFoundViewProps {
  user: UserProfile;
  items: LostFoundItem[];
  selectedUniversityId: string;
  language: AppLanguage;
  openReportSignal?: number;
  initialCaseId?: string | null;
  onClearInitialCase?: () => void;
  onSelectUniversity: (id: string) => void;
  onOpenSettings: () => void;
  onReportItem: (payload: {
    status: 'lost' | 'found';
    title: string;
    description: string;
    category: LostFoundItem['category'];
    zoneId: string;
    locationDetail: string;
    universityId: string;
    incidentDateTime: string;
    distinguishingMarks?: string;
    contactPhone?: string;
    imageUrl?: string;
    dropoffPoint: string;
    rewardEtb?: number;
  }) => void;
  onConfirmClaim: (itemId: string) => void;
  onMessageReporter: (
    reporterId: string,
    reporterName: string,
    universityShort: string,
    context: string
  ) => void;
  onCallReporter: (
    reporterId: string,
    reporterName: string,
    universityShort: string,
    context: string,
    callType: 'audio' | 'video'
  ) => void;
}

export const LostFoundView: React.FC<LostFoundViewProps> = ({
  user,
  items,
  selectedUniversityId,
  language,
  openReportSignal = 0,
  initialCaseId = null,
  onClearInitialCase,
  onSelectUniversity,
  onOpenSettings,
  onReportItem,
  onConfirmClaim,
  onMessageReporter,
  onCallReporter,
}) => {
  const [statusFilter, setStatusFilter] = useState<'all' | LostFoundStatus>('all');
  const [zoneId, setZoneId] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const [selectedCase, setSelectedCase] = useState<LostFoundItem | null>(null);

  const [showReportModal, setShowReportModal] = useState(false);
  const [reportStatus, setReportStatus] = useState<'lost' | 'found'>('lost');
  const [reportTitle, setReportTitle] = useState('');
  const [reportUniversityId, setReportUniversityId] = useState(user.universityId);
  const [reportCategory, setReportCategory] = useState<LostFoundItem['category']>('Electronics');
  const [reportZoneId, setReportZoneId] = useState(CAMPUS_ZONES[0].id);
  const [reportLocation, setReportLocation] = useState('');
  const [reportDateTime, setReportDateTime] = useState('Today · 11:00 AM');
  const [reportMarks, setReportMarks] = useState('');
  const [reportPhone, setReportPhone] = useState('');
  const [reportDropoff, setReportDropoff] = useState('Main Library Security Desk');
  const [reportReward, setReportReward] = useState('');
  const [reportDesc, setReportDesc] = useState('');
  const [reportImageUrl, setReportImageUrl] = useState<string | undefined>(undefined);
  const [reportImageName, setReportImageName] = useState('');
  const [reportError, setReportError] = useState('');

  const photoInputRef = useRef<HTMLInputElement>(null);

  const [claimItem, setClaimItem] = useState<LostFoundItem | null>(null);
  const [enteredCode, setEnteredCode] = useState('');
  const [claimFeedback, setClaimFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  useEffect(() => {
    if (openReportSignal > 0) {
      setShowReportModal(true);
    }
  }, [openReportSignal]);

  useEffect(() => {
    if (initialCaseId) {
      const target = items.find((i) => i.id === initialCaseId);
      if (target) {
        setSelectedCase(target);
      }
      onClearInitialCase?.();
    }
  }, [initialCaseId, items, onClearInitialCase]);

  useEffect(() => {
    if (selectedUniversityId !== 'all') {
      setReportUniversityId(selectedUniversityId);
    }
  }, [selectedUniversityId]);

  const visibleItems = useMemo(
    () =>
      filterLostFoundItems(items, {
        universityId: selectedUniversityId,
        status: statusFilter,
        zoneId,
        searchQuery,
      }),
    [items, selectedUniversityId, statusFilter, zoneId, searchQuery]
  );

  const countsByUni = useMemo(() => {
    const counts: Record<string, number> = {};
    items.forEach((i) => {
      counts[i.universityId] = (counts[i.universityId] ?? 0) + 1;
    });
    return counts;
  }, [items]);

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setReportImageUrl(URL.createObjectURL(file));
    setReportImageName(file.name);
    e.target.value = '';
  };

  const handleReportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateLostFoundReport({
      title: reportTitle,
      locationDetail: reportLocation,
      incidentDateTime: reportDateTime,
      description: reportDesc,
    });
    if (!validation.valid) {
      setReportError(validation.error ?? 'Please fill in all required Lost & Found fields.');
      return;
    }

    setReportError('');
    onReportItem({
      status: reportStatus,
      title: reportTitle.trim(),
      description: reportDesc.trim(),
      category: reportCategory,
      zoneId: reportZoneId,
      locationDetail: reportLocation.trim(),
      universityId: reportUniversityId || user.universityId,
      incidentDateTime: reportDateTime.trim(),
      distinguishingMarks: reportMarks.trim() || undefined,
      contactPhone: reportPhone.trim() || undefined,
      imageUrl: reportImageUrl,
      dropoffPoint: reportDropoff.trim() || 'Campus Security Desk',
      rewardEtb: reportStatus === 'lost' && reportReward ? Number(reportReward) : undefined,
    });

    setReportTitle('');
    setReportLocation('');
    setReportMarks('');
    setReportPhone('');
    setReportDesc('');
    setReportReward('');
    setReportImageUrl(undefined);
    setReportImageName('');
    setShowReportModal(false);
  };

  const handleVerifyClaim = (e: React.FormEvent) => {
    e.preventDefault();
    if (!claimItem) return;
    if (verifyHandoverCode(claimItem.handoverCode, enteredCode)) {
      onConfirmClaim(claimItem.id);
      setClaimFeedback({
        ok: true,
        text: `Handover code ${claimItem.handoverCode} verified. Item marked as returned.`,
      });
    } else {
      setClaimFeedback({
        ok: false,
        text: 'Code does not match. Ask the finder or security desk for the handover code.',
      });
    }
  };

  const selectedCaseZone = selectedCase
    ? CAMPUS_ZONES.find((z) => z.id === selectedCase.zoneId) ?? CAMPUS_ZONES[0]
    : null;

  const statusTabLabel = (st: 'all' | LostFoundStatus) => {
    if (st === 'all') return t(language, 'allReports');
    if (st === 'lost') return t(language, 'lostOnly');
    if (st === 'found') return t(language, 'foundOnly');
    return t(language, 'claimedOnly');
  };

  return (
    <div className="space-y-6">
      {/* Portal Header */}
      <section className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-mono uppercase tracking-wider text-zinc-500 mb-1">
              CampusLink Recovery Dispatch
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-zinc-950 dark:text-white tracking-tight">
              {t(language, 'lostFoundTitle')}
            </h1>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1">
              {t(language, 'lostFoundSubtitle')}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto">
            <button
              type="button"
              onClick={onOpenSettings}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 text-xs font-semibold rounded-xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-black text-zinc-900 dark:text-white hover:border-zinc-400 dark:hover:border-zinc-500 cursor-pointer"
            >
              <Settings className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t(language, 'settings')}</span>
            </button>

            <button
              type="button"
              onClick={() => setShowReportModal(true)}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold bg-blue-600 text-white hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 rounded-xl transition-colors whitespace-nowrap cursor-pointer"
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
              <span>{t(language, 'reportLostCta')}</span>
            </button>
          </div>
        </div>

        {/* Horizontal Side-Scroll Ethiopian Universities Strip */}
        <div className="pt-3 border-t border-zinc-200 dark:border-zinc-800">
          <UniversityStrip
            selectedUniversityId={selectedUniversityId}
            onSelectUniversity={onSelectUniversity}
            language={language}
            itemCountsByUniversity={countsByUni}
          />
        </div>
      </section>

      {/* Interactive Campus Zone Map + Status Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-5 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 mb-3">
              <h2 className="font-display font-bold text-sm text-zinc-950 dark:text-white">
                {t(language, 'campusSecurityMap')}
              </h2>
              {zoneId !== 'all' && (
                <button
                  type="button"
                  onClick={() => setZoneId('all')}
                  className="text-xs font-semibold text-zinc-700 dark:text-zinc-300 hover:underline cursor-pointer"
                >
                  {t(language, 'allZones')}
                </button>
              )}
            </div>

            <div className="relative w-full aspect-[16/10] bg-zinc-100 dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-xl overflow-hidden">
              <svg
                viewBox="0 0 400 250"
                className="w-full h-full text-zinc-300 dark:text-zinc-900"
                aria-hidden="true"
              >
                <defs>
                  <pattern id="campusGridAdaptive" width="25" height="25" patternUnits="userSpaceOnUse">
                    <path d="M 25 0 L 0 0 0 25" fill="none" stroke="currentColor" strokeWidth="1" />
                  </pattern>
                </defs>
                <rect width="400" height="250" fill="url(#campusGridAdaptive)" />
                <path
                  d="M 40 190 Q 190 120 330 70"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="6"
                  strokeLinecap="round"
                />
                <path
                  d="M 90 70 L 290 180"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
                <rect x="65" y="48" width="60" height="38" rx="4" fill="currentColor" />
                <rect x="242" y="38" width="70" height="42" rx="4" fill="currentColor" />
                <rect x="165" y="106" width="58" height="36" rx="4" fill="currentColor" />
                <rect x="280" y="155" width="66" height="40" rx="4" fill="currentColor" />
                <rect x="52" y="168" width="56" height="36" rx="4" fill="currentColor" />
              </svg>

              {CAMPUS_ZONES.map((zone) => {
                const count = items.filter(
                  (i) =>
                    i.zoneId === zone.id &&
                    (selectedUniversityId === 'all' || i.universityId === selectedUniversityId)
                ).length;
                const isSelected = zoneId === zone.id;

                return (
                  <button
                    key={zone.id}
                    type="button"
                    onClick={() => setZoneId(isSelected ? 'all' : zone.id)}
                    style={{ left: `${zone.xPercent}%`, top: `${zone.yPercent}%` }}
                    aria-label={`Filter by ${zone.name} (${count} reports)`}
                    className={`-translate-x-1/2 -translate-y-1/2 absolute px-2.5 py-1 rounded-xl text-[11px] font-semibold border transition-all cursor-pointer inline-flex items-center gap-1 whitespace-nowrap ${
                      isSelected
                        ? 'bg-blue-600 text-white border-blue-600 scale-105 z-10'
                        : 'bg-white text-zinc-900 border-zinc-300 hover:border-blue-600 dark:bg-zinc-900 dark:text-zinc-200 dark:border-zinc-700 dark:hover:border-blue-500'
                    }`}
                  >
                    <MapPin className="w-3 h-3 shrink-0" aria-hidden="true" />
                    <span>{zone.shortLabel}</span>
                    <span className="font-mono tabular-nums opacity-75">({count})</span>
                  </button>
                );
              })}
            </div>
          </div>

          <p className="text-xs text-zinc-500 mt-3">{t(language, 'lostFoundSubtitle')}</p>
        </div>

        <div className="lg:col-span-7 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-5 flex flex-col justify-between space-y-4">
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="inline-flex p-1 bg-zinc-50 dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-xl self-start">
                {(['all', 'lost', 'found', 'claimed'] as const).map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setStatusFilter(st)}
                    className={`px-3.5 py-1.5 text-xs font-semibold rounded-[2px] transition-colors cursor-pointer ${
                      statusFilter === st
                        ? 'bg-blue-600 text-white'
                        : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white'
                    }`}
                  >
                    {statusTabLabel(st)}
                  </button>
                ))}
              </div>

              <span className="text-xs font-mono text-zinc-500 tabular-nums">
                {visibleItems.length}
              </span>
            </div>

            <div className="relative">
              <Search
                className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t(language, 'searchLostFoundPlaceholder')}
                aria-label={t(language, 'searchLostFoundPlaceholder')}
                className="w-full pl-10 pr-4 py-2.5 text-sm bg-zinc-50 dark:bg-black text-zinc-950 dark:text-white placeholder:text-zinc-500 border border-zinc-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:border-zinc-950 dark:focus:border-white"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {CAMPUS_ZONES.map((z) => (
                <button
                  key={z.id}
                  type="button"
                  onClick={() => setZoneId(zoneId === z.id ? 'all' : z.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-xl border transition-colors cursor-pointer ${
                    zoneId === z.id
                      ? 'bg-blue-600 text-white border-blue-600 font-semibold'
                      : 'bg-zinc-50 text-zinc-700 border-zinc-200 hover:border-blue-600 dark:bg-black dark:text-zinc-400 dark:border-zinc-800 dark:hover:border-blue-500 dark:hover:text-white'
                  }`}
                >
                  {z.name}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800 flex items-center gap-3 text-xs text-zinc-600 dark:text-zinc-400">
            <ShieldCheck className="w-4 h-4 text-zinc-950 dark:text-zinc-200 shrink-0" aria-hidden="true" />
            <span>{t(language, 'modeLostFoundDesc')}</span>
          </div>
        </div>
      </div>

      {/* Recovery Dossier Grid */}
      {visibleItems.length === 0 ? (
        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-12 text-center">
          <p className="font-display font-semibold text-zinc-950 dark:text-white">
            {t(language, 'noLostFoundForUni')}
          </p>
          <button
            type="button"
            onClick={() => {
              setStatusFilter('all');
              setZoneId('all');
              setSearchQuery('');
              onSelectUniversity('all');
            }}
            className="mt-4 px-4 py-2 text-xs font-bold bg-blue-600 text-white hover:bg-blue-700 rounded-xl cursor-pointer"
          >
            {t(language, 'allReports')}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {visibleItems.map((item) => {
            const statusLabel =
              item.status === 'lost'
                ? t(language, 'lostOnly').toUpperCase()
                : item.status === 'found'
                ? t(language, 'foundOnly').toUpperCase()
                : t(language, 'claimedOnly').toUpperCase();

            return (
              <article
                key={item.id}
                className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl overflow-hidden flex flex-col justify-between hover:border-zinc-500 transition-colors"
              >
                <div>
                  {item.imageUrl && (
                    <button
                      type="button"
                      onClick={() => setSelectedCase(item)}
                      className="aspect-[16/9] w-full bg-zinc-100 dark:bg-zinc-900 overflow-hidden border-b border-zinc-200 dark:border-zinc-800 block cursor-pointer"
                    >
                      <img
                        src={item.imageUrl}
                        alt={item.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </button>
                  )}

                  <div className="p-5">
                    <div className="flex items-center justify-between gap-2 text-xs mb-2">
                      <span
                        className={`font-mono font-bold tracking-wide ${
                          item.status === 'claimed'
                            ? 'text-zinc-500'
                            : 'text-zinc-950 dark:text-white'
                        }`}
                      >
                        {statusLabel}
                      </span>
                      <span className="text-zinc-500">
                        {item.universityShort} · {item.category} · {item.reportedAt}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedCase(item)}
                      className="text-left font-display font-bold text-lg text-zinc-950 dark:text-white hover:underline leading-snug cursor-pointer"
                    >
                      {item.title}
                    </button>

                    <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-2 leading-relaxed line-clamp-2">
                      {item.description}
                    </p>

                    <div className="mt-4 pt-3 border-t border-zinc-200 dark:border-zinc-900 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-zinc-600 dark:text-zinc-400">
                      <div className="flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-zinc-500 shrink-0" aria-hidden="true" />
                        <span className="truncate">{item.locationDetail}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-zinc-500 shrink-0" aria-hidden="true" />
                        <span className="truncate">{item.incidentDateTime}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <KeyRound className="w-3.5 h-3.5 text-zinc-500 shrink-0" aria-hidden="true" />
                        <span className="truncate">{item.dropoffPoint}</span>
                      </div>
                      {item.distinguishingMarks && (
                        <div className="flex items-center gap-1.5">
                          <Tag className="w-3.5 h-3.5 text-zinc-500 shrink-0" aria-hidden="true" />
                          <span className="truncate">{item.distinguishingMarks}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-3 border-t border-zinc-200 dark:border-zinc-900 flex flex-wrap items-center justify-between gap-2">
                  <div className="text-xs text-zinc-500">
                    <span className="font-medium text-zinc-900 dark:text-zinc-200">
                      {item.reportedByName}
                    </span>
                    {item.rewardEtb ? (
                      <span className="font-mono font-semibold text-zinc-900 dark:text-zinc-200 ml-2">
                        · {formatEtb(item.rewardEtb)}
                      </span>
                    ) : null}
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setSelectedCase(item)}
                      className="px-2.5 py-1.5 text-xs font-semibold text-zinc-800 dark:text-zinc-200 bg-zinc-50 dark:bg-black border border-zinc-200 dark:border-zinc-800 hover:border-zinc-400 dark:hover:border-zinc-500 rounded-xl inline-flex items-center gap-1 cursor-pointer"
                    >
                      <Expand className="w-3 h-3" aria-hidden="true" />
                      <span>{t(language, 'viewDossier')}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        onCallReporter(
                          item.reportedById,
                          item.reportedByName,
                          item.universityShort,
                          `Lost & Found · ${item.title}`,
                          'audio'
                        )
                      }
                      aria-label={`${t(language, 'callSeller')} ${item.reportedByName}`}
                      className="p-1.5 text-zinc-800 dark:text-zinc-200 bg-zinc-50 dark:bg-black border border-zinc-200 dark:border-zinc-800 hover:border-zinc-400 dark:hover:border-zinc-500 rounded-xl cursor-pointer"
                    >
                      <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        onMessageReporter(
                          item.reportedById,
                          item.reportedByName,
                          item.universityShort,
                          `Lost & Found · ${item.title}`
                        )
                      }
                      className="px-3 py-1.5 text-xs font-medium text-zinc-800 dark:text-zinc-200 bg-zinc-50 dark:bg-black border border-zinc-200 dark:border-zinc-800 hover:border-zinc-400 dark:hover:border-zinc-500 rounded-xl inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{t(language, 'messageSeller')}</span>
                    </button>

                    {item.status !== 'claimed' ? (
                      <button
                        type="button"
                        onClick={() => {
                          setClaimItem(item);
                          setEnteredCode('');
                          setClaimFeedback(null);
                        }}
                        className="px-3 py-1.5 text-xs font-bold bg-blue-600 text-white hover:bg-blue-700 rounded-xl cursor-pointer whitespace-nowrap"
                      >
                        {item.status === 'found' ? 'Verify' : 'Match'}
                      </button>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-xs font-mono text-zinc-500 dark:text-zinc-400">
                        <CheckCircle2 className="w-4 h-4 text-zinc-950 dark:text-white" aria-hidden="true" />
                        <span>Done</span>
                      </span>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Case Dossier Modal */}
      {selectedCase && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Case details for ${selectedCase.title}`}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5"
        >
          <div className="bg-white dark:bg-zinc-900 rounded-2xl max-w-3xl w-full border border-zinc-200 dark:border-zinc-800 overflow-hidden shadow-2xl max-h-[92vh] flex flex-col text-zinc-950 dark:text-white">
            <div className="px-5 py-3.5 bg-zinc-50 dark:bg-black border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between gap-3 shrink-0">
              <div className="flex items-center gap-2 text-xs font-mono">
                <span className="font-bold uppercase">{selectedCase.status}</span>
                <span className="text-zinc-400">·</span>
                <span className="text-zinc-500 dark:text-zinc-400">
                  {selectedCase.universityShort} · {selectedCase.category}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCase(null)}
                aria-label="Close case details"
                className="p-1.5 rounded-xl text-zinc-500 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white hover:bg-zinc-200 dark:hover:bg-zinc-900 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 sm:p-6 overflow-y-auto space-y-5">
              {selectedCase.imageUrl ? (
                <div className="rounded-2xl overflow-hidden border border-zinc-200 dark:border-zinc-800 bg-black">
                  <img
                    src={selectedCase.imageUrl}
                    alt={selectedCase.title}
                    referrerPolicy="no-referrer"
                    className="w-full max-h-72 object-cover"
                  />
                </div>
              ) : (
                selectedCaseZone && (
                  <div className="relative h-40 bg-zinc-50 dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-2xl overflow-hidden p-4 flex flex-col justify-between">
                    <div className="flex items-center justify-between text-xs font-mono text-zinc-500 dark:text-zinc-400">
                      <span>CAMPUS ZONE</span>
                      <span className="text-zinc-950 dark:text-white font-bold">
                        {selectedCaseZone.name}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="w-10 h-10 rounded-xl bg-zinc-950 text-white dark:bg-white dark:text-black flex items-center justify-center shrink-0">
                        <MapPin className="w-5 h-5" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-sm font-bold">{selectedCase.locationDetail}</p>
                        <p className="text-xs text-zinc-500 dark:text-zinc-400">
                          {selectedCase.dropoffPoint}
                        </p>
                      </div>
                    </div>
                  </div>
                )
              )}

              <div>
                <h2 className="font-display text-xl sm:text-2xl font-bold">{selectedCase.title}</h2>
                <p className="text-sm text-zinc-700 dark:text-zinc-300 mt-2 leading-relaxed">
                  {selectedCase.description}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-zinc-50 dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-2xl p-4 text-xs">
                <div>
                  <span className="text-zinc-500">Location</span>
                  <p className="font-semibold mt-0.5">{selectedCase.locationDetail}</p>
                </div>
                <div>
                  <span className="text-zinc-500">Time</span>
                  <p className="font-semibold mt-0.5">{selectedCase.incidentDateTime}</p>
                </div>
                <div>
                  <span className="text-zinc-500">Drop-off Desk</span>
                  <p className="font-semibold mt-0.5">{selectedCase.dropoffPoint}</p>
                </div>
                <div>
                  <span className="text-zinc-500">Marks</span>
                  <p className="font-semibold mt-0.5">
                    {selectedCase.distinguishingMarks || 'Verified at handover desk'}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-zinc-200 dark:border-zinc-800">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      onCallReporter(
                        selectedCase.reportedById,
                        selectedCase.reportedByName,
                        selectedCase.universityShort,
                        `Lost & Found · ${selectedCase.title}`,
                        'audio'
                      );
                      setSelectedCase(null);
                    }}
                    className="px-3.5 py-2 text-xs font-semibold bg-zinc-50 dark:bg-black border border-zinc-300 dark:border-zinc-700 rounded-xl inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{t(language, 'callSeller')}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      onCallReporter(
                        selectedCase.reportedById,
                        selectedCase.reportedByName,
                        selectedCase.universityShort,
                        `Lost & Found · ${selectedCase.title}`,
                        'video'
                      );
                      setSelectedCase(null);
                    }}
                    className="px-3.5 py-2 text-xs font-semibold bg-zinc-50 dark:bg-black border border-zinc-300 dark:border-zinc-700 rounded-xl inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Video className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Video</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      onMessageReporter(
                        selectedCase.reportedById,
                        selectedCase.reportedByName,
                        selectedCase.universityShort,
                        `Lost & Found · ${selectedCase.title}`
                      );
                      setSelectedCase(null);
                    }}
                    className="px-3.5 py-2 text-xs font-semibold bg-zinc-50 dark:bg-black border border-zinc-300 dark:border-zinc-700 rounded-xl inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{t(language, 'messageSeller')}</span>
                  </button>
                </div>

                {selectedCase.status !== 'claimed' && (
                  <button
                    type="button"
                    onClick={() => {
                      const target = selectedCase;
                      setSelectedCase(null);
                      setClaimItem(target);
                      setEnteredCode('');
                      setClaimFeedback(null);
                    }}
                    className="px-4 py-2 text-xs font-bold bg-blue-600 text-white hover:bg-blue-700 rounded-xl cursor-pointer"
                  >
                    Verify Handover Code
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Report Modal */}
      {showReportModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t(language, 'reportLostCta')}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div className="bg-white dark:bg-zinc-900 rounded-2xl max-w-2xl w-full border border-zinc-200 dark:border-zinc-800 overflow-hidden shadow-2xl max-h-[92vh] flex flex-col text-zinc-950 dark:text-white">
            <div className="px-6 py-4 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between shrink-0">
              <h3 className="font-display font-bold text-lg">{t(language, 'reportLostCta')}</h3>
              <button
                type="button"
                onClick={() => setShowReportModal(false)}
                aria-label="Close report form"
                className="p-1.5 rounded-xl text-zinc-500 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleReportSubmit} className="p-6 space-y-4 overflow-y-auto">
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setReportStatus('lost')}
                  className={`py-2.5 px-3 text-xs font-bold rounded-xl border cursor-pointer ${
                    reportStatus === 'lost'
                      ? 'border-blue-600 bg-blue-600 text-white'
                      : 'border-zinc-200 bg-zinc-50 text-zinc-600 dark:border-zinc-800 dark:bg-black dark:text-zinc-400'
                  }`}
                >
                  {t(language, 'reportLostCta')}
                </button>
                <button
                  type="button"
                  onClick={() => setReportStatus('found')}
                  className={`py-2.5 px-3 text-xs font-bold rounded-xl border cursor-pointer ${
                    reportStatus === 'found'
                      ? 'border-blue-600 bg-blue-600 text-white'
                      : 'border-zinc-200 bg-zinc-50 text-zinc-600 dark:border-zinc-800 dark:bg-black dark:text-zinc-400'
                  }`}
                >
                  {t(language, 'reportFoundCta')}
                </button>
              </div>

              <div>
                <input
                  ref={photoInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoChange}
                  className="hidden"
                />
                {reportImageUrl ? (
                  <div className="relative rounded-xl overflow-hidden border border-zinc-200 dark:border-zinc-800 bg-black">
                    <button
                      type="button"
                      onClick={() => {
                        setReportImageUrl(undefined);
                        setReportImageName('');
                      }}
                      aria-label="Remove item photo"
                      className="absolute top-2 right-2 z-10 p-1.5 rounded-xl bg-black/80 text-white cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                    <img src={reportImageUrl} alt={reportImageName} className="w-full max-h-48 object-cover" />
                  </div>
                ) : (
                  <div className="flex flex-wrap items-center gap-2.5 p-3.5 rounded-xl border border-dashed border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-black">
                    <button
                      type="button"
                      onClick={() => photoInputRef.current?.click()}
                      className="px-3.5 py-2 text-xs font-semibold bg-white dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 rounded-xl inline-flex items-center gap-2 cursor-pointer"
                    >
                      <ImageIcon className="w-4 h-4" aria-hidden="true" />
                      <span>Upload Photo</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setReportImageUrl(PRODUCT_TEXTBOOKS_IMAGE);
                        setReportImageName('Sample textbook & calculator');
                      }}
                      className="px-3 py-2 text-xs font-medium text-zinc-600 dark:text-zinc-400 cursor-pointer"
                    >
                      + Sample Photo
                    </button>
                  </div>
                )}
              </div>

              <div>
                <label htmlFor="lf-title" className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1">
                  Item Name
                </label>
                <input
                  id="lf-title"
                  type="text"
                  value={reportTitle}
                  onChange={(e) => setReportTitle(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-zinc-50 dark:bg-black text-zinc-950 dark:text-white border border-zinc-200 dark:border-zinc-800 rounded-xl"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="lf-uni" className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1">
                    {t(language, 'campusFilterLabel')}
                  </label>
                  <select
                    id="lf-uni"
                    value={reportUniversityId}
                    onChange={(e) => setReportUniversityId(e.target.value)}
                    className="w-full px-3 py-2.5 text-sm bg-zinc-50 dark:bg-black text-zinc-950 dark:text-white border border-zinc-200 dark:border-zinc-800 rounded-xl"
                  >
                    {ETHIOPIAN_UNIVERSITIES.map((u) => (
                      <option key={u.id} value={u.id}>
                        {u.shortName} — {getUniversityDisplayName(u, language)}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="lf-cat" className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1">
                    Category
                  </label>
                  <select
                    id="lf-cat"
                    value={reportCategory}
                    onChange={(e) => setReportCategory(e.target.value as LostFoundItem['category'])}
                    className="w-full px-3 py-2.5 text-sm bg-zinc-50 dark:bg-black text-zinc-950 dark:text-white border border-zinc-200 dark:border-zinc-800 rounded-xl"
                  >
                    <option value="Electronics">Electronics</option>
                    <option value="ID & Documents">ID &amp; Documents</option>
                    <option value="Keys & Access">Keys &amp; Access</option>
                    <option value="Bags & Books">Bags &amp; Books</option>
                    <option value="Personal">Personal</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="lf-loc" className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1">
                    Exact Location / Building
                  </label>
                  <input
                    id="lf-loc"
                    type="text"
                    value={reportLocation}
                    onChange={(e) => setReportLocation(e.target.value)}
                    placeholder="e.g. 5 Kilo Lab 203"
                    className="w-full px-3.5 py-2.5 text-sm bg-zinc-50 dark:bg-black text-zinc-950 dark:text-white border border-zinc-200 dark:border-zinc-800 rounded-xl"
                  />
                </div>
                <div>
                  <label htmlFor="lf-dt" className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1">
                    Date &amp; Time
                  </label>
                  <input
                    id="lf-dt"
                    type="text"
                    value={reportDateTime}
                    onChange={(e) => setReportDateTime(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-zinc-50 dark:bg-black text-zinc-950 dark:text-white border border-zinc-200 dark:border-zinc-800 rounded-xl"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="lf-desc" className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1">
                  Description
                </label>
                <textarea
                  id="lf-desc"
                  rows={3}
                  value={reportDesc}
                  onChange={(e) => setReportDesc(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-zinc-50 dark:bg-black text-zinc-950 dark:text-white border border-zinc-200 dark:border-zinc-800 rounded-xl resize-none"
                />
              </div>

              {reportError && <p className="text-xs text-red-600 dark:text-red-400">{reportError}</p>}

              <div className="flex justify-end gap-2 pt-2 border-t border-zinc-200 dark:border-zinc-800">
                <button
                  type="button"
                  onClick={() => setShowReportModal(false)}
                  className="px-4 py-2 text-sm font-medium text-zinc-500 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-sm font-bold bg-blue-600 text-white hover:bg-blue-700 rounded-xl cursor-pointer"
                >
                  Submit
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Handover Verification Modal */}
      {claimItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Verify handover code"
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div className="bg-white dark:bg-zinc-900 rounded-2xl max-w-md w-full border border-zinc-200 dark:border-zinc-800 overflow-hidden shadow-2xl text-zinc-950 dark:text-white">
            <div className="px-6 py-4 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
              <h3 className="font-display font-bold text-base">
                {t(language, 'handoverCodeLabel')}
              </h3>
              <button
                type="button"
                onClick={() => setClaimItem(null)}
                aria-label="Close handover modal"
                className="p-1.5 rounded-xl text-zinc-500 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleVerifyClaim} className="p-6 space-y-4">
              <p className="font-display font-bold text-base">{claimItem.title}</p>
              <div className="p-3.5 bg-zinc-50 dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-xl text-xs">
                Code: <span className="font-mono font-bold">{claimItem.handoverCode}</span>
              </div>
              <input
                id="handover-code-input"
                type="text"
                value={enteredCode}
                onChange={(e) => setEnteredCode(e.target.value)}
                placeholder="e.g. AAU-482"
                className="w-full px-3.5 py-2.5 text-sm font-mono uppercase bg-zinc-50 dark:bg-black text-zinc-950 dark:text-white border border-zinc-200 dark:border-zinc-800 rounded-xl"
              />
              {claimFeedback && (
                <p className={`text-xs font-medium ${claimFeedback.ok ? '' : 'text-red-600 dark:text-red-400'}`}>
                  {claimFeedback.text}
                </p>
              )}
              <div className="flex justify-end">
                <button
                  type="submit"
                  className="px-4 py-2 text-sm font-bold bg-blue-600 text-white hover:bg-blue-700 rounded-xl cursor-pointer"
                >
                  Confirm
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
