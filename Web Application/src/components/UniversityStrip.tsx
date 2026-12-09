import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight, GraduationCap } from 'lucide-react';
import { ETHIOPIAN_UNIVERSITIES } from '../data/seedData';
import { getUniversityDisplayName, t } from '../i18n/translations';
import { AppLanguage } from '../types/campus';

interface UniversityStripProps {
  selectedUniversityId: string;
  onSelectUniversity: (universityId: string) => void;
  language: AppLanguage;
  itemCountsByUniversity?: Record<string, number>;
}

export const UniversityStrip: React.FC<UniversityStripProps> = ({
  selectedUniversityId,
  onSelectUniversity,
  language,
  itemCountsByUniversity,
}) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollByAmount = (delta: number) => {
    scrollRef.current?.scrollBy({ left: delta, behavior: 'smooth' });
  };

  const selectedUni =
    selectedUniversityId === 'all'
      ? null
      : ETHIOPIAN_UNIVERSITIES.find((u) => u.id === selectedUniversityId);

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-[11px] font-semibold text-zinc-600 dark:text-zinc-400">
          <GraduationCap className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>
            {t(language, 'campusFilterLabel')} · {ETHIOPIAN_UNIVERSITIES.length}{' '}
            {t(language, 'universitiesCountLabel')}
          </span>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => scrollByAmount(-260)}
            aria-label={t(language, 'scrollLeft')}
            title={t(language, 'scrollLeft')}
            className="w-7 h-7 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-black text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white hover:border-zinc-400 dark:hover:border-zinc-600 inline-flex items-center justify-center cursor-pointer transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollByAmount(260)}
            aria-label={t(language, 'scrollRight')}
            title={t(language, 'scrollRight')}
            className="w-7 h-7 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-black text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white hover:border-zinc-400 dark:hover:border-zinc-600 inline-flex items-center justify-center cursor-pointer transition-colors"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Horizontal side-scroll strip across all 28 Ethiopian universities */}
      <div
        ref={scrollRef}
        role="tablist"
        aria-label={t(language, 'universitiesCountLabel')}
        className="flex items-center gap-1.5 overflow-x-auto no-scrollbar scroll-smooth pb-0.5"
      >
        <button
          type="button"
          role="tab"
          aria-selected={selectedUniversityId === 'all'}
          onClick={() => onSelectUniversity('all')}
          className={`px-3 py-1.5 rounded-xl text-xs font-semibold border whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
            selectedUniversityId === 'all'
              ? 'bg-blue-600 text-white border-blue-600'
              : 'bg-zinc-50 text-zinc-700 border-zinc-200 hover:border-blue-500 hover:text-zinc-950 dark:bg-black dark:text-zinc-400 dark:border-zinc-800 dark:hover:border-blue-500 dark:hover:text-white'
          }`}
        >
          {t(language, 'allUniversities')}
        </button>

        {ETHIOPIAN_UNIVERSITIES.map((uni) => {
          const isSelected = selectedUniversityId === uni.id;
          const count = itemCountsByUniversity?.[uni.id];
          return (
            <button
              key={uni.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              title={`${getUniversityDisplayName(uni, language)} (${uni.city})`}
              onClick={() => onSelectUniversity(uni.id)}
              className={`px-2.5 py-1.5 rounded-xl text-xs font-semibold border whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                isSelected
                  ? 'bg-blue-600 text-white border-blue-600'
                  : 'bg-zinc-50 text-zinc-700 border-zinc-200 hover:border-blue-500 hover:text-zinc-950 dark:bg-black dark:text-zinc-400 dark:border-zinc-800 dark:hover:border-blue-500 dark:hover:text-white'
              }`}
            >
              <span className="font-bold">{uni.shortName}</span>
              <span
                className={`text-[11px] font-normal max-w-[140px] truncate ${
                  isSelected
                    ? 'text-blue-100'
                    : 'text-zinc-500 dark:text-zinc-500'
                }`}
              >
                · {getUniversityDisplayName(uni, language)}
              </span>
              {typeof count === 'number' && count > 0 && (
                <span
                  className={`font-mono text-[10px] px-1 rounded-[2px] ${
                    isSelected
                      ? 'bg-white/20 text-white'
                      : 'bg-zinc-200 text-zinc-700 dark:bg-zinc-900 dark:text-zinc-300'
                  }`}
                >
                  {count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {selectedUni && (
        <div className="px-3 py-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-black flex flex-wrap items-center justify-between gap-2 text-[11px] text-zinc-600 dark:text-zinc-400">
          <span>
            <strong className="text-zinc-950 dark:text-white">
              {selectedUni.shortName} — {getUniversityDisplayName(selectedUni, language)}
            </strong>{' '}
            · {selectedUni.city} · {selectedUni.campuses.slice(0, 2).join(', ')}
          </span>
          <span className="font-mono">{selectedUni.studentCountLabel}</span>
        </div>
      )}
    </div>
  );
};
