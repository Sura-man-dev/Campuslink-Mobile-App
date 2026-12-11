import React, { useMemo, useState } from 'react';
import { Compass, ShoppingBag, Users } from 'lucide-react';
import { t } from '../i18n/translations';
import {
  AppLanguage,
  LostFoundItem,
  MarketplaceItem,
  SocialPost,
  WorkspaceMode,
} from '../types/campus';
import { buildActivityHistory } from '../utils/campusLogic';

interface HistoryViewProps {
  language: AppLanguage;
  userId: string;
  posts: SocialPost[];
  marketItems: MarketplaceItem[];
  lostFoundItems: LostFoundItem[];
  onSwitchToMode: (mode: WorkspaceMode) => void;
}

export const HistoryView: React.FC<HistoryViewProps> = ({
  language,
  userId,
  posts,
  marketItems,
  lostFoundItems,
  onSwitchToMode,
}) => {
  const [filterSection, setFilterSection] = useState<
    'All' | 'Social' | 'Marketplace' | 'Lost & Found'
  >('All');

  const allEntries = useMemo(
    () =>
      buildActivityHistory({
        userId,
        posts,
        marketItems,
        lostFoundItems,
      }),
    [userId, posts, marketItems, lostFoundItems]
  );

  const visible =
    filterSection === 'All'
      ? allEntries
      : allEntries.filter((e) => e.section === filterSection);

  return (
    <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl overflow-hidden">
      <div className="p-5 bg-zinc-50 dark:bg-black border-b border-zinc-200 dark:border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-xl font-bold text-zinc-950 dark:text-white">
            {t(language, 'navHistory')}
          </h1>
          <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-0.5">
            Track your liked posts, campus updates, marketplace listings, and Lost &amp; Found reports.
          </p>
        </div>

        <div className="inline-flex border border-zinc-200 dark:border-zinc-800 rounded-xl overflow-hidden self-start sm:self-auto">
          {(['All', 'Social', 'Marketplace', 'Lost & Found'] as const).map((tab, idx) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilterSection(tab)}
              className={`px-3 py-1.5 text-xs font-semibold whitespace-nowrap cursor-pointer transition-colors ${
                idx > 0 ? 'border-l border-zinc-200 dark:border-zinc-800' : ''
              } ${
                filterSection === tab
                  ? 'bg-blue-600 text-white'
                  : 'bg-white dark:bg-black text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {visible.length === 0 ? (
        <div className="p-10 text-center space-y-3">
          <p className="font-display font-bold text-zinc-950 dark:text-white">
            No activity entries yet in {filterSection}
          </p>
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            Publish a post, list a marketplace item, or submit a Lost &amp; Found report to log it here.
          </p>
          <button
            type="button"
            onClick={() =>
              onSwitchToMode(
                filterSection === 'Marketplace'
                  ? 'marketplace'
                  : filterSection === 'Lost & Found'
                  ? 'lostfound'
                  : 'social'
              )
            }
            className="px-4 py-2 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-xl cursor-pointer"
          >
            Go to {filterSection === 'All' ? t(language, 'modeSocial') : filterSection}
          </button>
        </div>
      ) : (
        <div className="divide-y divide-zinc-200 dark:divide-zinc-800">
          {visible.map((entry) => (
            <div
              key={entry.id}
              className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-zinc-50 dark:hover:bg-black transition-colors"
            >
              <div className="flex items-start gap-3 min-w-0">
                <span className="w-9 h-9 rounded-xl bg-zinc-100 dark:bg-black border border-zinc-300 dark:border-zinc-700 text-zinc-950 dark:text-white flex items-center justify-center shrink-0 mt-0.5">
                  {entry.section === 'Social' && <Users className="w-4 h-4" />}
                  {entry.section === 'Marketplace' && <ShoppingBag className="w-4 h-4" />}
                  {entry.section === 'Lost & Found' && <Compass className="w-4 h-4" />}
                </span>
                <div className="min-w-0">
                  <p className="font-display font-bold text-sm text-zinc-950 dark:text-white truncate">
                    {entry.title}
                  </p>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-0.5">
                    {entry.section} · {entry.subtitle} · {entry.timestamp}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 shrink-0 self-start sm:self-center">
                <span className="text-xs font-mono text-zinc-700 dark:text-zinc-300 font-semibold">
                  {entry.statusLabel}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    onSwitchToMode(
                      entry.section === 'Marketplace'
                        ? 'marketplace'
                        : entry.section === 'Lost & Found'
                        ? 'lostfound'
                        : 'social'
                    )
                  }
                  className="px-3.5 py-1.5 text-xs font-semibold text-zinc-950 dark:text-white bg-zinc-100 dark:bg-black border border-zinc-300 dark:border-zinc-700 hover:border-zinc-400 dark:hover:border-zinc-500 rounded-xl cursor-pointer"
                >
                  Open
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
