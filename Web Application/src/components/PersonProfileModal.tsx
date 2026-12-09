import React from 'react';
import { Briefcase, Check, MapPin, MessageCircle, Phone, UserPlus, Video, X } from 'lucide-react';
import { PeerStudent, SocialPost } from '../types/campus';
import { UserAvatar } from './UserAvatar';

interface PersonProfileModalProps {
  person: PeerStudent | null;
  posts: SocialPost[];
  onToggleConnect: (peerId: string) => void;
  onMessagePerson: (peer: PeerStudent) => void;
  onCallPerson: (peer: PeerStudent, callType: 'audio' | 'video') => void;
  onOpenPostDetail?: (post: SocialPost) => void;
  onClose: () => void;
}

export const PersonProfileModal: React.FC<PersonProfileModalProps> = ({
  person,
  posts,
  onToggleConnect,
  onMessagePerson,
  onCallPerson,
  onOpenPostDetail,
  onClose,
}) => {
  if (!person) return null;

  const authoredPosts = posts.filter((p) => p.authorId === person.id);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Profile for ${person.name}`}
      className="fixed inset-0 z-50 bg-black/60 dark:bg-black/80 backdrop-blur-[2px] flex items-center justify-center p-4"
    >
      <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl max-w-xl w-full max-h-[90vh] overflow-hidden shadow-2xl flex flex-col text-zinc-950 dark:text-white">
        {/* Monochrome Cover Banner preserving classic header layout */}
        <div className="relative h-28 bg-zinc-200 dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800 px-5 pt-4 flex items-start justify-between">
          <span className="text-xs font-mono font-semibold text-zinc-900 dark:text-zinc-200 bg-white dark:bg-black px-2.5 py-1 rounded-xl border border-zinc-300 dark:border-zinc-700">
            {person.universityShort} Student Profile
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close student profile"
            className="p-1.5 rounded-xl bg-white dark:bg-black border border-zinc-300 dark:border-zinc-700 text-zinc-950 dark:text-white hover:border-zinc-400 dark:hover:border-zinc-500 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Profile Photo + Actions */}
        <div className="px-6 pb-5 border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900">
          <div className="-mt-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="flex items-end gap-4">
              <div className="p-1 bg-white dark:bg-black rounded-2xl border border-zinc-300 dark:border-zinc-700 shadow-sm">
                <UserAvatar
                  src={person.avatarUrl}
                  name={person.name}
                  initials={person.avatarInitials}
                  size="xl"
                />
              </div>
              <div className="pb-1">
                <h2 className="font-display font-bold text-xl text-zinc-950 dark:text-white">
                  {person.name}
                </h2>
                <p className="text-xs text-zinc-600 dark:text-zinc-400">
                  {person.handle} · {person.mutualConnections} mutual friends
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => onToggleConnect(person.id)}
                className={`px-3 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                  person.connected
                    ? 'bg-blue-50 dark:bg-blue-950/35 text-blue-700 dark:text-blue-300 border border-blue-600 dark:border-blue-500 hover:bg-blue-100 dark:hover:bg-blue-950/55'
                    : 'bg-blue-600 text-white border border-blue-600 hover:bg-blue-700'
                }`}
              >
                {person.connected ? (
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
                onClick={() => {
                  onClose();
                  onMessagePerson(person);
                }}
                className="px-3 py-2 rounded-xl text-xs font-semibold bg-zinc-100 dark:bg-black text-zinc-950 dark:text-white border border-zinc-300 dark:border-zinc-700 hover:border-zinc-400 dark:hover:border-zinc-500 inline-flex items-center gap-1.5 cursor-pointer"
              >
                <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Message</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onCallPerson(person, 'audio');
                }}
                aria-label={`Voice call ${person.name}`}
                className="p-2 rounded-xl bg-zinc-100 dark:bg-black text-zinc-950 dark:text-white border border-zinc-300 dark:border-zinc-700 hover:border-zinc-400 dark:hover:border-zinc-500 cursor-pointer"
              >
                <Phone className="w-3.5 h-3.5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onCallPerson(person, 'video');
                }}
                aria-label={`Video call ${person.name}`}
                className="p-2 rounded-xl bg-zinc-100 dark:bg-black text-zinc-950 dark:text-white border border-zinc-300 dark:border-zinc-700 hover:border-zinc-400 dark:hover:border-zinc-500 cursor-pointer"
              >
                <Video className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Scrollable Details & Posts */}
        <div className="flex-1 overflow-y-auto p-6 space-y-5 bg-zinc-50 dark:bg-black">
          <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-4 space-y-2.5 text-sm">
            <h3 className="font-bold text-xs uppercase tracking-wide text-zinc-500">
              Intro &amp; Campus Bio
            </h3>
            <p className="text-zinc-800 dark:text-zinc-200 leading-relaxed">{person.bio}</p>
            <div className="pt-2 border-t border-zinc-200 dark:border-zinc-800 space-y-1.5 text-xs text-zinc-600 dark:text-zinc-400">
              <p className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-zinc-950 dark:text-white" aria-hidden="true" />
                <span>
                  Studies at{' '}
                  <strong className="text-zinc-950 dark:text-white">{person.universityShort}</strong>{' '}
                  · {person.academicYear}
                </span>
              </p>
              <p className="flex items-center gap-2">
                <Briefcase
                  className="w-3.5 h-3.5 text-zinc-950 dark:text-white"
                  aria-hidden="true"
                />
                <span>Interests: {person.skills.join(' · ')}</span>
              </p>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="font-bold text-xs uppercase tracking-wide text-zinc-500">
              Recent Wall Posts ({authoredPosts.length})
            </h3>
            {authoredPosts.length === 0 ? (
              <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-5 text-xs text-zinc-600 dark:text-zinc-400">
                No recent public campus wall posts yet.
              </div>
            ) : (
              authoredPosts.map((post) => (
                <article
                  key={post.id}
                  className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-4 space-y-2"
                >
                  <div className="flex items-center justify-between text-xs text-zinc-500">
                    <span className="font-semibold text-zinc-950 dark:text-white">
                      {post.topic}
                    </span>
                    <span>{post.createdAt}</span>
                  </div>
                  {post.title && (
                    <button
                      type="button"
                      onClick={() => {
                        if (onOpenPostDetail) {
                          onClose();
                          onOpenPostDetail(post);
                        }
                      }}
                      className="text-left font-bold text-sm text-zinc-950 dark:text-white hover:underline cursor-pointer"
                    >
                      {post.title}
                    </button>
                  )}
                  <p className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
                    {post.content}
                  </p>
                </article>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
