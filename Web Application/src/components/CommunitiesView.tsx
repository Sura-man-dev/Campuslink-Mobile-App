import React, { useMemo, useState } from 'react';
import { Check, Plus, Search, Users, X } from 'lucide-react';
import { ETHIOPIAN_UNIVERSITIES } from '../data/seedData';
import { getUniversityDisplayName, t } from '../i18n/translations';
import { AppLanguage, CampusCommunity } from '../types/campus';
import { filterCommunities } from '../utils/campusLogic';
import { UniversityStrip } from './UniversityStrip';

interface CommunitiesViewProps {
  language: AppLanguage;
  communities: CampusCommunity[];
  selectedUniversityId: string;
  userUniversityId: string;
  onSelectUniversity: (id: string) => void;
  onToggleJoin: (communityId: string) => void;
  onCreateCommunity: (payload: {
    name: string;
    universityId: string;
    category: CampusCommunity['category'];
    description: string;
  }) => void;
}

const COMMUNITY_CATEGORIES: CampusCommunity['category'][] = [
  'Technology',
  'Campus Clubs',
  'Careers & Internships',
  'Sports & Arts',
  'Freshman Support',
];

export const CommunitiesView: React.FC<CommunitiesViewProps> = ({
  language,
  communities,
  selectedUniversityId,
  userUniversityId,
  onSelectUniversity,
  onToggleJoin,
  onCreateCommunity,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [createOpen, setCreateOpen] = useState(false);

  const [name, setName] = useState('');
  const [universityId, setUniversityId] = useState(userUniversityId);
  const [category, setCategory] = useState<CampusCommunity['category']>('Campus Clubs');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');

  const visibleCommunities = useMemo(
    () => filterCommunities(communities, selectedUniversityId, searchQuery),
    [communities, selectedUniversityId, searchQuery]
  );

  const countsByUni = useMemo(() => {
    const map: Record<string, number> = {};
    for (const comm of communities) {
      map[comm.universityId] = (map[comm.universityId] ?? 0) + 1;
    }
    return map;
  }, [communities]);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 4 || description.trim().length < 10) {
      setError('Enter a community name (4+ chars) and a brief description (10+ chars).');
      return;
    }
    setError('');
    onCreateCommunity({
      name: name.trim(),
      universityId,
      category,
      description: description.trim(),
    });
    setName('');
    setDescription('');
    setCreateOpen(false);
  };

  return (
    <div className="space-y-4">
      <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="font-display font-bold text-xl text-zinc-950 dark:text-white">
              {t(language, 'navCommunities')}
            </h1>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-0.5">
              Join campus clubs, tech builders, internship groups, or create a new student community.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setCreateOpen(true)}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl border border-blue-600 inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
            <span>Create Community</span>
          </button>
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
            placeholder="Search communities (e.g. Tech, Robotics, Sports, Internships)..."
            aria-label="Search campus communities"
            className="w-full pl-9 pr-4 py-2 text-sm bg-zinc-50 dark:bg-black text-zinc-950 dark:text-white placeholder:text-zinc-500 border border-zinc-300 dark:border-zinc-800 rounded-xl focus:outline-none focus:border-zinc-950 dark:focus:border-white"
          />
        </div>
      </div>

      {visibleCommunities.length === 0 ? (
        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-10 text-center">
          <p className="font-bold text-zinc-950 dark:text-white">
            No communities found for this university filter
          </p>
          <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1 mb-4">
            Start a new student group for your campus or switch back to {t(language, 'allUniversities')}.
          </p>
          <button
            type="button"
            onClick={() => setCreateOpen(true)}
            className="px-4 py-2 text-xs font-bold text-white bg-blue-600 rounded-xl hover:bg-blue-700 cursor-pointer"
          >
            Create Community
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {visibleCommunities.map((comm) => (
            <article
              key={comm.id}
              className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-5 flex flex-col justify-between gap-4 hover:border-zinc-400 dark:hover:border-zinc-600 transition-colors"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
                      {comm.universityShort} · {comm.category}
                    </p>
                    <h2 className="font-display font-bold text-base text-zinc-950 dark:text-white mt-0.5">
                      {comm.name}
                    </h2>
                  </div>
                  <span className="text-xs font-mono text-zinc-600 dark:text-zinc-400 tabular-nums shrink-0 inline-flex items-center gap-1">
                    <Users className="w-3.5 h-3.5" aria-hidden="true" />
                    {comm.memberCount.toLocaleString()}
                  </span>
                </div>
                <p className="text-sm text-zinc-700 dark:text-zinc-300 mt-2 leading-relaxed">
                  {comm.description}
                </p>
                <p className="text-xs text-zinc-500 mt-2">Created by {comm.creatorName}</p>
              </div>

              <button
                type="button"
                onClick={() => onToggleJoin(comm.id)}
                className={`w-full py-2 px-4 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1.5 border cursor-pointer transition-colors ${
                  comm.joined
                    ? 'bg-blue-50 dark:bg-blue-950/35 text-blue-700 dark:text-blue-300 border-blue-600 dark:border-blue-500 hover:bg-blue-100 dark:hover:bg-blue-950/55'
                    : 'bg-blue-600 text-white border-blue-600 hover:bg-blue-700'
                }`}
              >
                {comm.joined ? (
                  <>
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Joined Community</span>
                  </>
                ) : (
                  <>
                    <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Join Group</span>
                  </>
                )}
              </button>
            </article>
          ))}
        </div>
      )}

      {createOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Create Campus Community"
          className="fixed inset-0 z-50 bg-black/60 dark:bg-black/80 backdrop-blur-[2px] flex items-center justify-center p-4"
        >
          <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl text-zinc-950 dark:text-white">
            <div className="bg-zinc-50 dark:bg-black px-5 py-3.5 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
              <h2 className="font-display font-bold text-base">Create New Campus Community</h2>
              <button
                type="button"
                onClick={() => setCreateOpen(false)}
                aria-label="Close create community modal"
                className="p-1 rounded-xl text-zinc-500 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white hover:bg-zinc-200 dark:hover:bg-zinc-900 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreate} className="p-5 space-y-4">
              <div>
                <label
                  htmlFor="comm-name"
                  className="block text-xs font-semibold text-zinc-600 dark:text-zinc-400 mb-1"
                >
                  Community Name
                </label>
                <input
                  id="comm-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. 5 Kilo Web & Mobile Developers"
                  className="w-full px-3 py-2 text-sm bg-zinc-50 dark:bg-black text-zinc-950 dark:text-white border border-zinc-300 dark:border-zinc-800 rounded-xl focus:outline-none focus:border-zinc-950 dark:focus:border-white"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="comm-uni"
                    className="block text-xs font-semibold text-zinc-600 dark:text-zinc-400 mb-1"
                  >
                    University
                  </label>
                  <select
                    id="comm-uni"
                    value={universityId}
                    onChange={(e) => setUniversityId(e.target.value)}
                    className="w-full px-3 py-2 text-sm bg-zinc-50 dark:bg-black text-zinc-950 dark:text-white border border-zinc-300 dark:border-zinc-800 rounded-xl focus:outline-none focus:border-zinc-950 dark:focus:border-white"
                  >
                    <option value="all">{t(language, 'allUniversities')}</option>
                    {ETHIOPIAN_UNIVERSITIES.map((uni) => (
                      <option key={uni.id} value={uni.id}>
                        {uni.shortName} — {getUniversityDisplayName(uni, language)}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="comm-cat"
                    className="block text-xs font-semibold text-zinc-600 dark:text-zinc-400 mb-1"
                  >
                    Category
                  </label>
                  <select
                    id="comm-cat"
                    value={category}
                    onChange={(e) => setCategory(e.target.value as CampusCommunity['category'])}
                    className="w-full px-3 py-2 text-sm bg-zinc-50 dark:bg-black text-zinc-950 dark:text-white border border-zinc-300 dark:border-zinc-800 rounded-xl focus:outline-none focus:border-zinc-950 dark:focus:border-white"
                  >
                    {COMMUNITY_CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="comm-desc"
                  className="block text-xs font-semibold text-zinc-600 dark:text-zinc-400 mb-1"
                >
                  Description &amp; Purpose
                </label>
                <textarea
                  id="comm-desc"
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="What will members discuss, organize, or share in this group?"
                  className="w-full px-3 py-2 text-sm bg-zinc-50 dark:bg-black text-zinc-950 dark:text-white border border-zinc-300 dark:border-zinc-800 rounded-xl focus:outline-none focus:border-zinc-950 dark:focus:border-white"
                />
              </div>

              {error && <p className="text-xs text-red-600 dark:text-red-400">{error}</p>}

              <div className="flex justify-end gap-2 pt-2 border-t border-zinc-200 dark:border-zinc-800">
                <button
                  type="button"
                  onClick={() => setCreateOpen(false)}
                  className="px-4 py-2 text-xs font-semibold bg-zinc-100 dark:bg-black text-zinc-700 dark:text-zinc-300 border border-zinc-300 dark:border-zinc-700 rounded-xl cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-xs font-bold bg-blue-600 hover:bg-blue-700 text-white rounded-xl border border-blue-600 cursor-pointer"
                >
                  Create Community
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
