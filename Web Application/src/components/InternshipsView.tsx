import React, { useMemo, useState } from 'react';
import { Briefcase, Calendar, Check, MapPin, MessageCircle, Search } from 'lucide-react';
import { t } from '../i18n/translations';
import { AppLanguage, InternshipOpportunity } from '../types/campus';
import { filterInternships } from '../utils/campusLogic';
import { UniversityStrip } from './UniversityStrip';

interface InternshipsViewProps {
  language: AppLanguage;
  internships: InternshipOpportunity[];
  selectedUniversityId: string;
  onSelectUniversity: (id: string) => void;
  onToggleApply: (internshipId: string) => void;
  onAskAboutInternship: (item: InternshipOpportunity) => void;
}

export const InternshipsView: React.FC<InternshipsViewProps> = ({
  language,
  internships,
  selectedUniversityId,
  onSelectUniversity,
  onToggleApply,
  onAskAboutInternship,
}) => {
  const [searchQuery, setSearchQuery] = useState('');

  const visible = useMemo(
    () => filterInternships(internships, selectedUniversityId, searchQuery),
    [internships, selectedUniversityId, searchQuery]
  );

  const countsByUni = useMemo(() => {
    const map: Record<string, number> = {};
    for (const item of internships) {
      map[item.universityId] = (map[item.universityId] ?? 0) + 1;
    }
    return map;
  }, [internships]);

  return (
    <div className="space-y-4">
      <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="font-display font-bold text-xl text-zinc-950 dark:text-white">
              {t(language, 'navInternships')}
            </h1>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-0.5">
              Verified summer internships, graduate trainee intakes, and fellowships open to Ethiopian
              university students.
            </p>
          </div>
          <span className="font-mono text-xs font-semibold text-zinc-950 dark:text-white bg-zinc-100 dark:bg-black border border-zinc-300 dark:border-zinc-700 px-3 py-1.5 rounded-xl tabular-nums self-start sm:self-auto">
            {visible.length} Open Roles
          </span>
        </div>

        <UniversityStrip
          selectedUniversityId={selectedUniversityId}
          onSelectUniversity={onSelectUniversity}
          language={language}
          itemCountsByUniversity={countsByUni}
        />

        <div className="relative">
          <Search
            className="w-4 h-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search internships by company, role, city (e.g. Chapa, Safaricom, Software)..."
            aria-label="Search internship opportunities"
            className="w-full pl-9 pr-4 py-2 text-sm bg-zinc-50 dark:bg-black text-zinc-950 dark:text-white placeholder:text-zinc-500 border border-zinc-300 dark:border-zinc-800 rounded-xl focus:outline-none focus:border-zinc-950 dark:focus:border-white"
          />
        </div>
      </div>

      {visible.length === 0 ? (
        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-10 text-center">
          <p className="font-bold text-zinc-950 dark:text-white">
            No matching internship openings
          </p>
          <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1 mb-4">
            Switch to {t(language, 'allUniversities')} or clear your search filter to view all openings.
          </p>
          <button
            type="button"
            onClick={() => {
              onSelectUniversity('all');
              setSearchQuery('');
            }}
            className="px-4 py-2 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-xl cursor-pointer"
          >
            Show All Opportunities
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {visible.map((item) => (
            <article
              key={item.id}
              className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-zinc-400 dark:hover:border-zinc-600 transition-colors"
            >
              <div className="space-y-1.5 min-w-0">
                <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                  <span className="font-bold text-zinc-950 dark:text-white">
                    {item.organization}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{item.type}</span>
                  <span aria-hidden="true">·</span>
                  <span>{item.universityShort} Focus</span>
                </div>
                <h2 className="font-display font-bold text-base text-zinc-950 dark:text-white">
                  {item.title}
                </h2>
                <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
                  {item.description}
                </p>
                <div className="flex flex-wrap items-center gap-4 pt-1 text-xs text-zinc-600 dark:text-zinc-400">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-zinc-700 dark:text-zinc-300" aria-hidden="true" />
                    {item.location}
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-zinc-950 dark:text-white font-semibold">
                    <Briefcase className="w-3.5 h-3.5 text-zinc-700 dark:text-zinc-300" aria-hidden="true" />
                    {item.stipendLabel}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-zinc-700 dark:text-zinc-300" aria-hidden="true" />
                    Deadline: {item.deadline}
                  </span>
                </div>
              </div>

              <div className="flex sm:flex-col items-stretch gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => onToggleApply(item.id)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1.5 border cursor-pointer whitespace-nowrap transition-colors ${
                    item.applied
                      ? 'bg-blue-50 dark:bg-blue-950/35 text-blue-700 dark:text-blue-300 border-blue-600 dark:border-blue-500'
                      : 'bg-blue-600 hover:bg-blue-700 text-white border-blue-600'
                  }`}
                >
                  {item.applied ? (
                    <>
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Applied</span>
                    </>
                  ) : (
                    <span>Apply Now</span>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => onAskAboutInternship(item)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold bg-zinc-100 dark:bg-black hover:bg-zinc-200 dark:hover:bg-zinc-900 text-zinc-950 dark:text-white border border-zinc-300 dark:border-zinc-700 inline-flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
                >
                  <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Ask Mentor</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};
