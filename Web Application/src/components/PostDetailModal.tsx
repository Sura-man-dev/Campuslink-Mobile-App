import React, { useState } from 'react';
import {
  Bookmark,
  MessageSquare,
  Phone,
  Share2,
  ThumbsUp,
  Video,
  X,
} from 'lucide-react';
import { t } from '../i18n/translations';
import { AppLanguage, SocialPost, UserProfile } from '../types/campus';
import { CampusVideoPlayer } from './CampusVideoPlayer';
import { UserAvatar } from './UserAvatar';

interface PostDetailModalProps {
  post: SocialPost | null;
  currentUser: UserProfile;
  language: AppLanguage;
  onClose: () => void;
  onToggleLike: (postId: string) => void;
  onToggleShare: (postId: string) => void;
  onToggleBookmark: (postId: string) => void;
  onAddComment: (postId: string, content: string) => void;
  onViewPersonProfile: (authorId: string) => void;
  onMessageAuthor: (post: SocialPost) => void;
  onCallAuthor: (post: SocialPost, callType: 'audio' | 'video') => void;
}

export const PostDetailModal: React.FC<PostDetailModalProps> = ({
  post,
  currentUser,
  language,
  onClose,
  onToggleLike,
  onToggleShare,
  onToggleBookmark,
  onAddComment,
  onViewPersonProfile,
  onMessageAuthor,
  onCallAuthor,
}) => {
  const [commentDraft, setCommentDraft] = useState('');

  if (!post) return null;

  const hasMedia = Boolean(post.mediaUrl || post.mediaType === 'video');

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={post.title || `Post by ${post.authorName}`}
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-[2px] flex items-center justify-center p-3 sm:p-5"
    >
      <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl max-w-4xl w-full max-h-[92vh] overflow-hidden shadow-2xl flex flex-col text-zinc-950 dark:text-white">
        <div className="px-5 py-3.5 bg-zinc-50 dark:bg-black border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
            <span className="font-mono font-bold text-zinc-950 dark:text-white">
              {post.universityShort}
            </span>
            <span aria-hidden="true">·</span>
            <span>{post.topic}</span>
            {post.communityName && (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-zinc-800 dark:text-zinc-200 font-semibold truncate">
                  {post.communityName}
                </span>
              </>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close post detail"
            className="p-1.5 rounded-xl text-zinc-500 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white hover:bg-zinc-200 dark:hover:bg-zinc-900 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto grid grid-cols-1 lg:grid-cols-12 min-h-0">
          {hasMedia && (
            <div className="lg:col-span-7 bg-black border-b lg:border-b-0 lg:border-r border-zinc-200 dark:border-zinc-800 flex flex-col justify-center">
              {post.mediaType === 'video' ? (
                <CampusVideoPlayer
                  mediaUrl={post.mediaUrl}
                  videoPreset={post.videoPreset}
                  durationSec={post.videoDurationSec}
                  viewsCount={post.viewsCount}
                  caption={post.mediaCaption}
                />
              ) : (
                <div>
                  <img
                    src={post.mediaUrl}
                    alt={post.mediaCaption || post.title || 'Post photo'}
                    referrerPolicy="no-referrer"
                    className="w-full max-h-[65vh] object-contain bg-black"
                  />
                  {post.mediaCaption && (
                    <p className="px-4 py-2 text-xs text-zinc-300 bg-zinc-950 border-t border-zinc-800">
                      {post.mediaCaption}
                    </p>
                  )}
                </div>
              )}
            </div>
          )}

          <div
            className={`${
              hasMedia ? 'lg:col-span-5' : 'lg:col-span-12'
            } flex flex-col min-h-0 bg-white dark:bg-zinc-900`}
          >
            <div className="p-5 border-b border-zinc-200 dark:border-zinc-800 space-y-4">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-3 min-w-0">
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onViewPersonProfile(post.authorId);
                    }}
                    className="cursor-pointer shrink-0 rounded-xl"
                  >
                    <UserAvatar
                      src={post.authorAvatarUrl}
                      name={post.authorName}
                      size="md"
                    />
                  </button>
                  <div className="min-w-0">
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onViewPersonProfile(post.authorId);
                      }}
                      className="font-bold text-sm text-zinc-950 dark:text-white hover:underline block text-left truncate cursor-pointer"
                    >
                      {post.authorName}
                    </button>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400">
                      {post.authorHandle} · {post.createdAt}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onCallAuthor(post, 'audio');
                    }}
                    aria-label={`Voice call ${post.authorName}`}
                    className="p-1.5 rounded-xl bg-zinc-50 dark:bg-black border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white hover:border-zinc-400 dark:hover:border-zinc-500 cursor-pointer"
                  >
                    <Phone className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onCallAuthor(post, 'video');
                    }}
                    aria-label={`Video call ${post.authorName}`}
                    className="p-1.5 rounded-xl bg-zinc-50 dark:bg-black border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white hover:border-zinc-400 dark:hover:border-zinc-500 cursor-pointer"
                  >
                    <Video className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onMessageAuthor(post);
                    }}
                    className="px-2.5 py-1.5 rounded-xl text-xs font-semibold bg-zinc-50 dark:bg-black border border-zinc-200 dark:border-zinc-800 text-zinc-950 dark:text-white hover:border-zinc-400 dark:hover:border-zinc-500 cursor-pointer"
                  >
                    {t(language, 'messageSeller')}
                  </button>
                </div>
              </div>

              {post.title && (
                <h2 className="font-display font-bold text-lg text-zinc-950 dark:text-white leading-snug">
                  {post.title}
                </h2>
              )}

              <p className="text-sm text-zinc-700 dark:text-zinc-200 leading-relaxed whitespace-pre-line">
                {post.content}
              </p>

              <div className="pt-3 border-t border-zinc-200 dark:border-zinc-800 space-y-2.5">
                <div className="flex items-center justify-between text-xs font-mono text-zinc-500 dark:text-zinc-400 tabular-nums">
                  <span>
                    {post.likes} {t(language, 'likeAction')}
                  </span>
                  <span>
                    {post.comments.length} {t(language, 'commentAction')} · {post.reposts}{' '}
                    {t(language, 'shareAction')}
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-1.5">
                  <button
                    type="button"
                    onClick={() => onToggleLike(post.id)}
                    className={`py-2 px-2.5 rounded-xl text-xs font-bold border inline-flex items-center justify-center gap-1.5 cursor-pointer ${
                      post.likedByMe
                        ? 'bg-blue-600 text-white border-blue-600'
                        : 'bg-zinc-50 text-zinc-700 border-zinc-200 hover:border-blue-600 dark:bg-black dark:text-zinc-300 dark:border-zinc-800 dark:hover:border-blue-500'
                    }`}
                  >
                    <ThumbsUp className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>
                      {post.likedByMe ? t(language, 'likedAction') : t(language, 'likeAction')}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onToggleShare(post.id)}
                    className={`py-2 px-2.5 rounded-xl text-xs font-bold border inline-flex items-center justify-center gap-1.5 cursor-pointer ${
                      post.repostedByMe
                        ? 'bg-blue-600 text-white border-blue-600'
                        : 'bg-zinc-50 text-zinc-700 border-zinc-200 hover:border-blue-600 dark:bg-black dark:text-zinc-300 dark:border-zinc-800 dark:hover:border-blue-500'
                    }`}
                  >
                    <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{t(language, 'shareAction')}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onToggleBookmark(post.id)}
                    className={`py-2 px-2.5 rounded-xl text-xs font-bold border inline-flex items-center justify-center gap-1.5 cursor-pointer ${
                      post.bookmarkedByMe
                        ? 'bg-blue-600 text-white border-blue-600'
                        : 'bg-zinc-50 text-zinc-700 border-zinc-200 hover:border-blue-600 dark:bg-black dark:text-zinc-300 dark:border-zinc-800 dark:hover:border-blue-500'
                    }`}
                  >
                    <Bookmark className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>
                      {post.bookmarkedByMe ? t(language, 'savedAction') : t(language, 'saveAction')}
                    </span>
                  </button>
                </div>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-3 bg-zinc-50 dark:bg-black">
              <p className="text-xs font-bold uppercase tracking-wide text-zinc-500 inline-flex items-center gap-1.5">
                <MessageSquare className="w-3.5 h-3.5" aria-hidden="true" />
                <span>
                  {t(language, 'commentAction')} ({post.comments.length})
                </span>
              </p>

              {post.comments.length === 0 ? (
                <p className="text-xs text-zinc-500 py-4">
                  No comments yet. Start the campus conversation below.
                </p>
              ) : (
                <div className="space-y-2.5">
                  {post.comments.map((c) => (
                    <div key={c.id} className="flex items-start gap-2.5">
                      <UserAvatar
                        src={c.authorAvatarUrl}
                        name={c.authorName}
                        size="xs"
                      />
                      <div className="flex-1 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl px-3 py-2">
                        <div className="flex items-center gap-1.5 text-xs mb-0.5">
                          <span className="font-bold text-zinc-950 dark:text-white">
                            {c.authorName}
                          </span>
                          <span className="text-zinc-500">{c.universityShort}</span>
                          <span className="text-zinc-400 dark:text-zinc-600">· {c.createdAt}</span>
                        </div>
                        <p className="text-xs text-zinc-700 dark:text-zinc-200 leading-relaxed">
                          {c.content}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!commentDraft.trim()) return;
                onAddComment(post.id, commentDraft.trim());
                setCommentDraft('');
              }}
              className="p-3.5 bg-white dark:bg-zinc-900 border-t border-zinc-200 dark:border-zinc-800 flex items-center gap-2 shrink-0"
            >
              <UserAvatar
                src={currentUser.avatarUrl}
                name={currentUser.name}
                initials={currentUser.avatarInitials}
                size="xs"
              />
              <input
                type="text"
                value={commentDraft}
                onChange={(e) => setCommentDraft(e.target.value)}
                placeholder={t(language, 'commentAction') + '...'}
                aria-label={t(language, 'commentAction')}
                className="flex-1 px-3 py-2 text-xs bg-zinc-50 dark:bg-black text-zinc-950 dark:text-white placeholder:text-zinc-500 border border-zinc-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:border-zinc-950 dark:focus:border-white"
              />
              <button
                type="submit"
                className="px-3.5 py-2 text-xs font-bold bg-blue-600 text-white hover:bg-blue-700 rounded-xl cursor-pointer"
              >
                {t(language, 'commentAction')}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
