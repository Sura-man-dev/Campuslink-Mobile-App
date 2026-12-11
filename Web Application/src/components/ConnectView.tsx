import React, { useMemo, useState } from 'react';
import { Check, MessageCircle, Phone, Search, UserPlus } from 'lucide-react';
import { t } from '../i18n/translations';
import { AppLanguage, PeerStudent } from '../types/campus';
import { filterPeerStudents } from '../utils/campusLogic';
import { UniversityStrip } from './UniversityStrip';
import { UserAvatar } from './UserAvatar';

interface ConnectViewProps {
  language: AppLanguage;
  peers: PeerStudent[];
  selectedUniversityId: string;
  onSelectUniversity: (id: string) => void;
  onToggleConnect: (peerId: string) => void;
  onMessagePeer: (peer: PeerStudent) => void;
  onCallPeer: (peer: PeerStudent) => void;
  onViewPersonProfile: (peerId: string) => void;
}

export const ConnectView: React.FC<ConnectViewProps> = ({
  language,
  peers,
  selectedUniversityId,
  onSelectUniversity,
  onToggleConnect,
  onMessagePeer,
  onCallPeer,
  onViewPersonProfile,
}) => {
  const [connectionFilter, setConnectionFilter] = useState<'all' | 'connected' | 'discover'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const visiblePeers = useMemo(
    () =>
      filterPeerStudents(peers, {
        universityId: selectedUniversityId,
        connectionFilter,
        searchQuery,
      }),
    [peers, selectedUniversityId, connectionFilter, searchQuery]
  );

  const countsByUni = useMemo(() => {
    const map: Record<string, number> = {};
    for (const peer of peers) {
      map[peer.universityId] = (map[peer.universityId] ?? 0) + 1;
    }
    return map;
  }, [peers]);

  const connectedCount = peers.filter((p) => p.connected).length;

  return (
    <div className="space-y-4">
      <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="font-display text-xl font-bold text-zinc-950 dark:text-white">
              {t(language, 'navConnect')}
            </h1>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-0.5">
              Find students across Ethiopian universities, view profiles, connect, call, or message directly.
            </p>
          </div>
          <span className="font-mono text-xs font-semibold text-zinc-950 dark:text-white bg-zinc-100 dark:bg-black border border-zinc-300 dark:border-zinc-700 px-3 py-1.5 rounded-xl self-start sm:self-auto tabular-nums">
            {connectedCount} Friends
          </span>
        </div>

        <UniversityStrip
          selectedUniversityId={selectedUniversityId}
          onSelectUniversity={onSelectUniversity}
          language={language}
          itemCountsByUniversity={countsByUni}
        />

        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search
              className="w-4 h-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search students by name, campus, department, or interests..."
              aria-label="Search students"
              className="w-full pl-9 pr-4 py-2 text-sm bg-zinc-50 dark:bg-black text-zinc-950 dark:text-white placeholder:text-zinc-500 border border-zinc-300 dark:border-zinc-800 rounded-xl focus:outline-none focus:border-zinc-950 dark:focus:border-white"
            />
          </div>

          <div className="inline-flex border border-zinc-200 dark:border-zinc-800 rounded-xl overflow-hidden shrink-0">
            {(['all', 'discover', 'connected'] as const).map((tab, index) => (
              <button
                key={tab}
                type="button"
                onClick={() => setConnectionFilter(tab)}
                className={`px-3.5 py-2 text-xs font-semibold capitalize cursor-pointer transition-colors ${
                  index > 0 ? 'border-l border-zinc-200 dark:border-zinc-800' : ''
                } ${
                  connectionFilter === tab
                    ? 'bg-blue-600 text-white'
                    : 'bg-white dark:bg-black text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white'
                }`}
              >
                {tab === 'all' ? 'All People' : tab === 'connected' ? 'Friends' : 'Suggestions'}
              </button>
            ))}
          </div>
        </div>
      </div>

      {visiblePeers.length === 0 ? (
        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-10 text-center">
          <p className="font-bold text-zinc-950 dark:text-white">
            No matching students in this campus filter
          </p>
          <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1 mb-4">
            Try viewing {t(language, 'allUniversities')} or clearing your search query.
          </p>
          <button
            type="button"
            onClick={() => {
              onSelectUniversity('all');
              setConnectionFilter('all');
              setSearchQuery('');
            }}
            className="px-4 py-2 text-xs font-bold text-white bg-blue-600 rounded-xl hover:bg-blue-700 cursor-pointer"
          >
            Reset Directory Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {visiblePeers.map((peer) => (
            <article
              key={peer.id}
              className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-4 flex flex-col justify-between gap-4 hover:border-zinc-400 dark:hover:border-zinc-600 transition-colors"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <button
                      type="button"
                      onClick={() => onViewPersonProfile(peer.id)}
                      className="cursor-pointer shrink-0 rounded-xl"
                    >
                      <UserAvatar
                        src={peer.avatarUrl}
                        name={peer.name}
                        initials={peer.avatarInitials}
                        size="lg"
                      />
                    </button>
                    <div className="min-w-0">
                      <button
                        type="button"
                        onClick={() => onViewPersonProfile(peer.id)}
                        className="font-display font-bold text-base text-zinc-950 dark:text-white hover:underline truncate block text-left cursor-pointer"
                      >
                        {peer.name}
                      </button>
                      <p className="text-xs text-zinc-600 dark:text-zinc-400 truncate">
                        {peer.universityShort} · {peer.department}
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400 tabular-nums shrink-0">
                    {peer.mutualConnections} mutual
                  </span>
                </div>

                <p className="text-xs font-semibold text-zinc-800 dark:text-zinc-200 mt-3">
                  {peer.academicYear}
                </p>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1 leading-relaxed">
                  {peer.bio}
                </p>

                <p className="text-xs text-zinc-500 mt-3 pt-2.5 border-t border-zinc-200 dark:border-zinc-800">
                  Interests: {peer.skills.join(' · ')}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onToggleConnect(peer.id)}
                  className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1.5 border transition-colors cursor-pointer ${
                    peer.connected
                      ? 'bg-blue-50 dark:bg-blue-950/35 text-blue-700 dark:text-blue-300 border-blue-600 dark:border-blue-500 hover:bg-blue-100 dark:hover:bg-blue-950/55'
                      : 'bg-blue-600 text-white border-blue-600 hover:bg-blue-700'
                  }`}
                >
                  {peer.connected ? (
                    <>
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Friends</span>
                    </>
                  ) : (
                    <>
                      <UserPlus className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Add Friend</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => onMessagePeer(peer)}
                  className="py-2 px-3 rounded-xl text-xs font-semibold text-zinc-950 dark:text-white bg-zinc-100 dark:bg-black border border-zinc-300 dark:border-zinc-700 hover:border-zinc-400 dark:hover:border-zinc-500 inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{t(language, 'messageSeller')}</span>
                </button>

                <button
                  type="button"
                  onClick={() => onCallPeer(peer)}
                  aria-label={`Call ${peer.name}`}
                  className="p-2 rounded-xl text-zinc-950 dark:text-white bg-zinc-100 dark:bg-black border border-zinc-300 dark:border-zinc-700 hover:border-zinc-400 dark:hover:border-zinc-500 cursor-pointer"
                >
                  <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};
