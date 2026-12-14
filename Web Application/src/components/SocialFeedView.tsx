import React, { useMemo, useState } from 'react';
import {
  Briefcase,
  Check,
  Expand,
  Film,
  Image as ImageIcon,
  Layers,
  MessageSquare,
  Plus,
  Search,
  Share2,
  ThumbsUp,
} from 'lucide-react';
import { ETHIOPIAN_UNIVERSITIES } from '../data/seedData';
import { getUniversityDisplayName, t } from '../i18n/translations';
import {
  AppLanguage,
  CampusCommunity,
  InternshipOpportunity,
  MediaFeedFilter,
  SocialPost,
  SocialTopic,
  UserProfile,
} from '../types/campus';
import { filterSocialPosts } from '../utils/campusLogic';
import { CampusVideoPlayer } from './CampusVideoPlayer';
import { UniversityStrip } from './UniversityStrip';
import { UserAvatar } from './UserAvatar';

interface SocialFeedViewProps {
  user: UserProfile;
  posts: SocialPost[];
  communities: CampusCommunity[];
  internships: InternshipOpportunity[];
  selectedUniversityId: string;
  language: AppLanguage;
  onSelectUniversity: (id: string) => void;
  onOpenCreatePost: (initialMediaMode?: 'image' | 'video') => void;
  onOpenPostDetail: (post: SocialPost) => void;
  onToggleLike: (postId: string) => void;
  onToggleShare: (postId: string) => void;
  onAddComment: (postId: string, content: string) => void;
  onViewPersonProfile: (authorId: string) => void;
  onMessageAuthor: (
    authorId: string,
    authorName: string,
    universityShort: string,
    context: string
  ) => void;
  onOpenCommunities: () => void;
  onOpenInternships: () => void;
  onToggleJoinCommunity: (communityId: string) => void;
}

const TOPICS: SocialTopic[] = [
  'All',
  'Campus News',
  'Student Life',
  'Internships',
  'Communities',
  'Events',
];

export const SocialFeedView: React.FC<SocialFeedViewProps> = ({
  user,
  posts,
  communities,
  internships,
  selectedUniversityId,
  language,
  onSelectUniversity,
  onOpenCreatePost,
  onOpenPostDetail,
  onToggleLike,
  onToggleShare,
  onAddComment,
  onViewPersonProfile,
  onMessageAuthor,
  onOpenCommunities,
  onOpenInternships,
  onToggleJoinCommunity,
}) => {
  const [topic, setTopic] = useState<SocialTopic>('All');
  const [mediaFilter, setMediaFilter] = useState<MediaFeedFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'recent' | 'popular'>('recent');
  const [sharedFeedbackId, setSharedFeedbackId] = useState<string | null>(null);

  const [expandedComments, setExpandedComments] = useState<Record<string, boolean>>({});
  const [commentDrafts, setCommentDrafts] = useState<Record<string, string>>({});

  const visiblePosts = useMemo(
    () =>
      filterSocialPosts(posts, {
        universityId: selectedUniversityId,
        topic,
        mediaFilter,
        searchQuery,
        sortBy,
      }),
    [posts, selectedUniversityId, topic, mediaFilter, searchQuery, sortBy]
  );

  const postCountsByUni = useMemo(() => {
    const counts: Record<string, number> = {};
    posts.forEach((p) => {
      counts[p.universityId] = (counts[p.universityId] ?? 0) + 1;
    });
    return counts;
  }, [posts]);

  const selectedUniObj = ETHIOPIAN_UNIVERSITIES.find((u) => u.id === selectedUniversityId);

  const topicLabel = (tp: SocialTopic) => {
    switch (tp) {
      case 'All':
        return t(language, 'topicAll');
      case 'Campus News':
        return t(language, 'topicCampusNews');
      case 'Student Life':
        return t(language, 'topicStudentLife');
      case 'Internships':
        return t(language, 'topicInternships');
      case 'Communities':
        return t(language, 'topicCommunities');
      case 'Events':
        return t(language, 'topicEvents');
    }
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 py-5">
      {/* Center Classic News Feed */}
      <div className="xl:col-span-8 space-y-4">
        {/* Main Page `+` Create Post Launcher Card */}
        <section
          aria-label={t(language, 'createPostCta')}
          className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-4 space-y-3 shadow-sm"
        >
          <div className="flex items-center gap-3">
            <UserAvatar
              src={user.avatarUrl}
              name={user.name}
              initials={user.avatarInitials}
              size="md"
            />
            <button
              type="button"
              onClick={() => onOpenCreatePost('image')}
              className="flex-1 text-left px-4 py-3 bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200 dark:border-zinc-700 hover:border-blue-400 dark:hover:border-blue-600 rounded-xl text-sm text-zinc-500 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white transition-all cursor-pointer"
            >
              {t(language, 'composerPlaceholder')}
            </button>
            <button
              type="button"
              onClick={() => onOpenCreatePost('image')}
              aria-label={t(language, 'createPostCta')}
              title={t(language, 'createPostCta')}
              className="w-10 h-10 bg-blue-600 text-white hover:bg-blue-500 rounded-xl inline-flex items-center justify-center shrink-0 cursor-pointer transition-all shadow-sm shadow-blue-600/30"
            >
              <Plus className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          <div className="pt-2.5 border-t border-zinc-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => onOpenCreatePost('image')}
                className="px-3 py-1.5 rounded-[3px] text-xs font-semibold bg-zinc-50 dark:bg-black text-zinc-800 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-800 hover:border-blue-600 dark:hover:border-blue-500 inline-flex items-center gap-1.5 cursor-pointer"
              >
                <ImageIcon className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" aria-hidden="true" />
                <span>{t(language, 'mediaPhotos')}</span>
              </button>
              <button
                type="button"
                onClick={() => onOpenCreatePost('video')}
                className="px-3 py-1.5 rounded-[3px] text-xs font-semibold bg-zinc-50 dark:bg-black text-zinc-800 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-800 hover:border-blue-600 dark:hover:border-blue-500 inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Film className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" aria-hidden="true" />
                <span>{t(language, 'mediaVideos')}</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => onOpenCreatePost('image')}
              className="px-3.5 py-1.5 rounded-[3px] text-xs font-bold bg-blue-600 text-white hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 inline-flex items-center gap-1.5 cursor-pointer transition-colors"
            >
              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t(language, 'createPostCta')}</span>
            </button>
          </div>
        </section>


        {/* Horizontal Side-Scroll Ethiopian Universities Strip */}
        <section
          aria-label={t(language, 'universitiesCountLabel')}
          className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-4 space-y-3 shadow-sm"
        >
          <div className="flex items-center justify-between gap-2">
            <div>
              <h1 className="font-display font-bold text-sm text-zinc-950 dark:text-white">
                {selectedUniObj
                  ? getUniversityDisplayName(selectedUniObj, language)
                  : t(language, 'socialTitle')}
              </h1>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-0.5">
                {t(language, 'socialSubtitle')}
              </p>
            </div>
            <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400 tabular-nums shrink-0">
              {visiblePosts.length}
            </span>
          </div>

          <UniversityStrip
            selectedUniversityId={selectedUniversityId}
            onSelectUniversity={onSelectUniversity}
            language={language}
            itemCountsByUniversity={postCountsByUni}
          />
        </section>

        {/* Media Filter + Sort + Topic Tabs */}
        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-3 space-y-2 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-zinc-200 dark:border-zinc-900">
            <div className="inline-flex border border-zinc-200 dark:border-zinc-800 rounded-[3px] overflow-hidden">
              {(
                [
                  { id: 'all', label: t(language, 'mediaAll') },
                  { id: 'image', label: t(language, 'mediaPhotos') },
                  { id: 'video', label: t(language, 'mediaVideos') },
                ] as const
              ).map((tab, idx) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setMediaFilter(tab.id)}
                  className={`px-3 py-1.5 text-xs font-bold cursor-pointer transition-colors ${
                    idx > 0 ? 'border-l border-zinc-200 dark:border-zinc-800' : ''
                  } ${
                    mediaFilter === tab.id
                      ? 'bg-blue-600 text-white'
                      : 'bg-zinc-50 text-zinc-600 hover:text-zinc-950 dark:bg-black dark:text-zinc-400 dark:hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="inline-flex border border-zinc-200 dark:border-zinc-800 rounded-[3px] overflow-hidden shrink-0">
              <button
                type="button"
                onClick={() => setSortBy('recent')}
                className={`px-2.5 py-1.5 text-[11px] font-semibold cursor-pointer ${
                  sortBy === 'recent'
                    ? 'bg-blue-600 text-white'
                    : 'bg-zinc-50 text-zinc-600 hover:text-zinc-950 dark:bg-black dark:text-zinc-400 dark:hover:text-white'
                }`}
              >
                {t(language, 'sortRecent')}
              </button>
              <button
                type="button"
                onClick={() => setSortBy('popular')}
                className={`px-2.5 py-1.5 text-[11px] font-semibold border-l border-zinc-200 dark:border-zinc-800 cursor-pointer ${
                  sortBy === 'popular'
                    ? 'bg-blue-600 text-white'
                    : 'bg-zinc-50 text-zinc-600 hover:text-zinc-950 dark:bg-black dark:text-zinc-400 dark:hover:text-white'
                }`}
              >
                {t(language, 'sortPopular')}
              </button>
            </div>
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
            {TOPICS.map((tp) => (
              <button
                key={tp}
                type="button"
                onClick={() => setTopic(tp)}
                className={`px-2.5 py-1 text-xs font-semibold rounded-[3px] border transition-colors whitespace-nowrap cursor-pointer ${
                  topic === tp
                    ? 'bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300 border-blue-600 dark:border-blue-500'
                    : 'bg-zinc-50 dark:bg-black text-zinc-600 dark:text-zinc-400 border-zinc-200 dark:border-zinc-800 hover:border-blue-500 hover:text-zinc-950 dark:hover:text-white'
                }`}
              >
                {topicLabel(tp)}
              </button>
            ))}
          </div>
        </div>

        {/* Feed Post Cards */}
        {visiblePosts.length === 0 ? (
          <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-10 text-center space-y-3">
            <p className="font-display font-bold text-zinc-950 dark:text-white">
              {t(language, 'noPostsForUni')}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2">
              <button
                type="button"
                onClick={() => onOpenCreatePost('image')}
                className="px-4 py-2 text-xs font-bold bg-blue-600 hover:bg-blue-700 text-white rounded-[3px] cursor-pointer"
              >
                {t(language, 'beFirstToPost')}
              </button>
              <button
                type="button"
                onClick={() => {
                  setTopic('All');
                  setMediaFilter('all');
                  setSearchQuery('');
                  onSelectUniversity('all');
                }}
                className="px-4 py-2 text-xs font-semibold border border-zinc-300 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 rounded-[3px] cursor-pointer"
              >
                {t(language, 'allUniversities')}
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            {visiblePosts.map((post) => {
              const isCommentsOpen = Boolean(expandedComments[post.id]);
              return (
                <article
                  key={post.id}
                  className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl overflow-hidden hover:border-zinc-300 dark:hover:border-zinc-700 hover:shadow-lg dark:hover:shadow-black/30 transition-all duration-200"
                >
                  <div className="p-4">
                    {/* Author Header */}
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <button
                          type="button"
                          onClick={() => onViewPersonProfile(post.authorId)}
                          aria-label={`View profile for ${post.authorName}`}
                          className="cursor-pointer shrink-0 rounded-[3px]"
                        >
                          <UserAvatar
                            src={post.authorAvatarUrl}
                            name={post.authorName}
                            size="md"
                          />
                        </button>

                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-x-1.5 text-sm">
                            <button
                              type="button"
                              onClick={() => onViewPersonProfile(post.authorId)}
                              className="font-bold text-zinc-950 dark:text-white hover:underline cursor-pointer text-left"
                            >
                              {post.authorName}
                            </button>
                            {post.communityName && (
                              <>
                                <span className="text-xs text-zinc-500">·</span>
                                <button
                                  type="button"
                                  onClick={onOpenCommunities}
                                  className="text-xs font-semibold text-zinc-600 dark:text-zinc-300 hover:underline cursor-pointer"
                                >
                                  {post.communityName}
                                </button>
                              </>
                            )}
                          </div>
                          <div className="flex flex-wrap items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400">
                            <span>{post.createdAt}</span>
                            <span aria-hidden="true">·</span>
                            <span className="font-mono font-semibold text-zinc-950 dark:text-white">
                              {post.universityShort}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{post.topic}</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => onOpenPostDetail(post)}
                          aria-label={`${t(language, 'viewDetail')}: ${post.title || post.authorName}`}
                          className="text-xs font-semibold text-zinc-700 dark:text-zinc-300 bg-zinc-50 dark:bg-black hover:border-zinc-950 dark:hover:border-white px-2.5 py-1.5 rounded-[3px] border border-zinc-200 dark:border-zinc-800 inline-flex items-center gap-1 cursor-pointer"
                        >
                          <Expand className="w-3 h-3" aria-hidden="true" />
                          <span className="hidden sm:inline">{t(language, 'viewDetail')}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            onMessageAuthor(
                              post.authorId,
                              post.authorName,
                              post.universityShort,
                              `Campus Feed · ${post.title || post.topic}`
                            )
                          }
                          aria-label={`${t(language, 'messageSeller')} ${post.authorName}`}
                          className="text-xs font-semibold text-zinc-950 dark:text-white bg-zinc-50 dark:bg-black hover:border-zinc-950 dark:hover:border-white px-2.5 py-1.5 rounded-[3px] border border-zinc-200 dark:border-zinc-800 transition-colors whitespace-nowrap cursor-pointer"
                        >
                          {t(language, 'messageSeller')}
                        </button>
                      </div>
                    </div>

                    {post.title && (
                      <button
                        type="button"
                        onClick={() => onOpenPostDetail(post)}
                        className="text-left font-display font-bold text-base text-zinc-950 dark:text-white hover:underline mb-1.5 block cursor-pointer"
                      >
                        {post.title}
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => onOpenPostDetail(post)}
                      className="text-left text-sm text-zinc-700 dark:text-zinc-200 leading-relaxed whitespace-pre-line block w-full cursor-pointer"
                    >
                      {post.content}
                    </button>
                  </div>

                  {(post.mediaUrl || post.mediaType === 'video') && (
                    <div>
                      {post.mediaType === 'video' ? (
                        <CampusVideoPlayer
                          mediaUrl={post.mediaUrl}
                          videoPreset={post.videoPreset}
                          durationSec={post.videoDurationSec}
                          viewsCount={post.viewsCount}
                          caption={post.mediaCaption}
                          onOpenDetail={() => onOpenPostDetail(post)}
                        />
                      ) : (
                        <div className="border-y border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-black">
                          <button
                            type="button"
                            onClick={() => onOpenPostDetail(post)}
                            className="w-full block cursor-pointer"
                          >
                            <img
                              src={post.mediaUrl}
                              alt={post.mediaCaption || post.title || 'Campus update media'}
                              referrerPolicy="no-referrer"
                              className="w-full max-h-96 object-cover"
                            />
                          </button>
                          {post.mediaCaption && (
                            <p className="px-4 py-2 text-xs text-zinc-600 dark:text-zinc-400 bg-zinc-50 dark:bg-zinc-950 border-t border-zinc-200 dark:border-zinc-800">
                              {post.mediaCaption}
                            </p>
                          )}
                        </div>
                      )}
                    </div>
                  )}

                  {/* Stats Summary */}
                  <div className="px-4 py-2 flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400 border-b border-zinc-200 dark:border-zinc-800">
                    <span className="font-mono tabular-nums">
                      {post.likes} {t(language, 'likeAction')}
                    </span>
                    <button
                      type="button"
                      onClick={() => onOpenPostDetail(post)}
                      className="flex items-center gap-3 font-mono tabular-nums hover:text-zinc-950 dark:hover:text-white cursor-pointer"
                    >
                      <span>
                        {post.comments.length} {t(language, 'commentAction')}
                      </span>
                      <span>
                        {post.reposts} {t(language, 'shareAction')}
                      </span>
                    </button>
                  </div>

                  {/* Rectangular Action Bar */}
                  <div className="p-3 grid grid-cols-3 gap-2 bg-white dark:bg-zinc-900">
                    <button
                      type="button"
                      onClick={() => onToggleLike(post.id)}
                      className={`py-2 px-3 rounded-xl inline-flex items-center justify-center gap-1.5 text-xs font-bold border transition-all cursor-pointer ${
                        post.likedByMe
                          ? 'bg-blue-600 text-white border-blue-600 shadow-sm shadow-blue-600/30'
                          : 'bg-zinc-50 text-zinc-700 border-zinc-200 hover:border-blue-500 hover:text-blue-600 dark:bg-zinc-800 dark:text-zinc-300 dark:border-zinc-700 dark:hover:border-blue-500 dark:hover:text-blue-400'
                      }`}
                    >
                      <ThumbsUp className="w-4 h-4" aria-hidden="true" />
                      <span>
                        {post.likedByMe ? t(language, 'likedAction') : t(language, 'likeAction')}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        setExpandedComments((prev) => ({
                          ...prev,
                          [post.id]: !prev[post.id],
                        }))
                      }
                      aria-expanded={isCommentsOpen}
                      className="py-2 px-3 rounded-xl inline-flex items-center justify-center gap-1.5 text-xs font-bold bg-zinc-50 text-zinc-700 border border-zinc-200 hover:border-blue-500 hover:text-blue-600 dark:bg-zinc-800 dark:text-zinc-300 dark:border-zinc-700 dark:hover:border-blue-500 dark:hover:text-blue-400 transition-all cursor-pointer"
                    >
                      <MessageSquare className="w-4 h-4" aria-hidden="true" />
                      <span>{t(language, 'commentAction')}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        onToggleShare(post.id);
                        setSharedFeedbackId(post.id);
                        setTimeout(() => setSharedFeedbackId(null), 1600);
                      }}
                      className={`py-2 px-3 rounded-xl inline-flex items-center justify-center gap-1.5 text-xs font-bold border transition-all cursor-pointer ${
                        post.repostedByMe
                          ? 'bg-blue-600 text-white border-blue-600 shadow-sm shadow-blue-600/30'
                          : 'bg-zinc-50 text-zinc-700 border-zinc-200 hover:border-blue-500 hover:text-blue-600 dark:bg-zinc-800 dark:text-zinc-300 dark:border-zinc-700 dark:hover:border-blue-500 dark:hover:text-blue-400'
                      }`}
                    >
                      <Share2 className="w-4 h-4" aria-hidden="true" />
                      <span>
                        {sharedFeedbackId === post.id ? '✓' : t(language, 'shareAction')}
                      </span>
                    </button>
                  </div>

                  {/* Inline Comments Drawer */}
                  {isCommentsOpen && (
                    <div className="p-4 bg-zinc-50 dark:bg-black border-t border-zinc-200 dark:border-zinc-800 space-y-2.5">
                      {post.comments.map((comment) => (
                        <div key={comment.id} className="flex items-start gap-2.5">
                          <UserAvatar
                            src={comment.authorAvatarUrl}
                            name={comment.authorName}
                            size="xs"
                          />
                          <div className="flex-1 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-[3px] px-3 py-2">
                            <div className="flex items-center gap-2 text-xs mb-0.5">
                              <button
                                type="button"
                                onClick={() => {
                                  if (comment.authorId) onViewPersonProfile(comment.authorId);
                                }}
                                className="font-bold text-zinc-950 dark:text-white hover:underline cursor-pointer"
                              >
                                {comment.authorName}
                              </button>
                              <span className="text-zinc-500 dark:text-zinc-400">
                                {comment.universityShort}
                              </span>
                              <span className="text-zinc-400 dark:text-zinc-500">
                                · {comment.createdAt}
                              </span>
                            </div>
                            <p className="text-xs sm:text-sm text-zinc-800 dark:text-zinc-200">
                              {comment.content}
                            </p>
                          </div>
                        </div>
                      ))}

                      <form
                        onSubmit={(e) => {
                          e.preventDefault();
                          const draft = (commentDrafts[post.id] ?? '').trim();
                          if (!draft) return;
                          onAddComment(post.id, draft);
                          setCommentDrafts((prev) => ({ ...prev, [post.id]: '' }));
                        }}
                        className="flex items-center gap-2 pt-1"
                      >
                        <UserAvatar
                          src={user.avatarUrl}
                          name={user.name}
                          initials={user.avatarInitials}
                          size="xs"
                        />
                        <input
                          type="text"
                          value={commentDrafts[post.id] ?? ''}
                          onChange={(e) =>
                            setCommentDrafts((prev) => ({
                              ...prev,
                              [post.id]: e.target.value,
                            }))
                          }
                          placeholder={t(language, 'commentAction') + '...'}
                          aria-label={t(language, 'commentAction')}
                          className="flex-1 px-3 py-1.5 text-xs bg-white dark:bg-zinc-950 text-zinc-950 dark:text-white placeholder:text-zinc-500 border border-zinc-200 dark:border-zinc-800 rounded-[3px] focus:outline-none focus:border-zinc-950 dark:focus:border-white"
                        />
                        <button
                          type="submit"
                          className="px-3.5 py-1.5 text-xs font-bold bg-blue-600 text-white hover:bg-blue-700 rounded-[3px] cursor-pointer"
                        >
                          {t(language, 'commentAction')}
                        </button>
                      </form>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Right Column: Search, What's New, What's Happening, Internships, Communities */}
      <aside className="xl:col-span-4 space-y-4">
        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-3 shadow-sm">
          <div className="relative">
            <Search
              className="w-4 h-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t(language, 'searchSocialPlaceholder')}
              aria-label={t(language, 'searchSocialPlaceholder')}
              className="w-full pl-9 pr-3 py-2.5 text-sm bg-zinc-50 dark:bg-zinc-800 text-zinc-950 dark:text-white placeholder:text-zinc-400 border border-zinc-200 dark:border-zinc-700 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
            />
          </div>
        </div>

        {/* WHAT'S NEW */}
        <section
          aria-label={t(language, 'whatsNewTitle')}
          className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl overflow-hidden shadow-sm"
        >
          <div className="bg-zinc-50 dark:bg-zinc-800/60 border-b border-zinc-200 dark:border-zinc-700 px-4 py-3 flex items-center justify-between">
            <h2 className="font-display font-bold text-xs uppercase tracking-wide text-zinc-800 dark:text-zinc-300">
              {t(language, 'whatsNewTitle')}
            </h2>
          </div>
          <div className="divide-y divide-zinc-200 dark:divide-zinc-800">
            <button
              type="button"
              onClick={() => {
                onSelectUniversity('aau');
                setTopic('Internships');
              }}
              className="w-full px-4 py-3 text-left hover:bg-zinc-50 dark:hover:bg-black transition-colors cursor-pointer"
            >
              <p className="text-[11px] font-mono font-semibold text-zinc-500 dark:text-zinc-400">
                AAU · 6 Kilo Courtyard
              </p>
              <p className="text-xs font-bold text-zinc-950 dark:text-white mt-0.5">
                Safaricom &amp; Chapa Summer Internship Expo Open Today
              </p>
              <p className="text-[11px] text-zinc-500 mt-0.5">On-site CV reviews until 4:30 PM</p>
            </button>

            <button
              type="button"
              onClick={() => {
                onSelectUniversity('aastu');
                setTopic('Internships');
              }}
              className="w-full px-4 py-3 text-left hover:bg-zinc-50 dark:hover:bg-black transition-colors cursor-pointer"
            >
              <p className="text-[11px] font-mono font-semibold text-zinc-500 dark:text-zinc-400">
                AASTU · Kilinto ICT Block
              </p>
              <p className="text-xs font-bold text-zinc-950 dark:text-white mt-0.5">
                Amharic AI &amp; Robotics Demo Day Thursday 2:00 PM
              </p>
              <p className="text-[11px] text-zinc-500 mt-0.5">Portfolio reviews with Addis leads</p>
            </button>

            <button
              type="button"
              onClick={() => {
                onSelectUniversity('ju');
                setTopic('Campus News');
              }}
              className="w-full px-4 py-3 text-left hover:bg-zinc-50 dark:hover:bg-black transition-colors cursor-pointer"
            >
              <p className="text-[11px] font-mono font-semibold text-zinc-500 dark:text-zinc-400">
                JU · Main Campus
              </p>
              <p className="text-xs font-bold text-zinc-950 dark:text-white mt-0.5">
                Evening Campus Shuttle Extended Until 11:30 PM
              </p>
              <p className="text-[11px] text-zinc-500 mt-0.5">Added weekend open-mic lounge</p>
            </button>
          </div>
        </section>

        {/* WHAT'S HAPPENING */}
        <section
          aria-label={t(language, 'whatsHappeningTitle')}
          className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl overflow-hidden shadow-sm"
        >
          <div className="bg-zinc-50 dark:bg-zinc-800/60 border-b border-zinc-200 dark:border-zinc-700 px-4 py-3 flex items-center justify-between">
            <h2 className="font-display font-bold text-xs uppercase tracking-wide text-zinc-800 dark:text-zinc-300">
              {t(language, 'whatsHappeningTitle')}
            </h2>
          </div>
          <div className="divide-y divide-zinc-200 dark:divide-zinc-800">
            <button
              type="button"
              onClick={() => {
                onSelectUniversity('bdu');
                setTopic('Events');
              }}
              className="w-full px-4 py-2.5 text-left hover:bg-zinc-50 dark:hover:bg-black cursor-pointer"
            >
              <p className="text-xs font-bold text-zinc-950 dark:text-white">
                BDU Poly Robotics &amp; Football Final
              </p>
              <p className="text-[11px] text-zinc-500 mt-0.5">
                Saturday · BiT Auditorium &amp; Pitch
              </p>
            </button>
            <button
              type="button"
              onClick={() => {
                onSelectUniversity('mu');
                setTopic('Campus News');
              }}
              className="w-full px-4 py-2.5 text-left hover:bg-zinc-50 dark:hover:bg-black cursor-pointer"
            >
              <p className="text-xs font-bold text-zinc-950 dark:text-white">
                Mekelle EiT-M Library Extended Study Hours
              </p>
              <p className="text-[11px] text-zinc-500 mt-0.5">
                Endayesus Campus · Midnight Exam Prep
              </p>
            </button>
          </div>
        </section>

        {/* INTERNSHIP OPPORTUNITIES */}
        <section
          aria-label={t(language, 'navInternships')}
          className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl overflow-hidden shadow-sm"
        >
          <div className="bg-zinc-50 dark:bg-zinc-800/60 border-b border-zinc-200 dark:border-zinc-700 px-4 py-3 flex items-center justify-between">
            <h2 className="font-display font-bold text-xs uppercase tracking-wide text-zinc-800 dark:text-zinc-300 inline-flex items-center gap-1.5">
              <Briefcase className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t(language, 'navInternships')}</span>
            </h2>
            <button
              type="button"
              onClick={onOpenInternships}
              className="text-[11px] font-bold text-zinc-950 dark:text-white hover:underline cursor-pointer"
            >
              {t(language, 'viewAllInternships')}
            </button>
          </div>
          <div className="p-3 space-y-2.5">
            {internships.slice(0, 2).map((job) => (
              <div
                key={job.id}
                className="p-2.5 bg-zinc-50 dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-[3px]"
              >
                <p className="text-[11px] font-mono font-bold text-zinc-500 dark:text-zinc-400">
                  {job.organization}
                </p>
                <p className="text-xs font-bold text-zinc-950 dark:text-white mt-0.5">{job.title}</p>
                <p className="text-[11px] text-zinc-500 mt-1 font-mono">
                  {job.stipendLabel} · {job.deadline}
                </p>
              </div>
            ))}
            <button
              type="button"
              onClick={onOpenInternships}
              className="w-full py-2 px-3 bg-blue-600 text-white hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 text-xs font-bold rounded-[3px] cursor-pointer transition-colors"
            >
              {t(language, 'viewAllInternships')} ({internships.length})
            </button>
          </div>
        </section>

        {/* COMMUNITIES */}
        <section
          aria-label={t(language, 'navCommunities')}
          className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl overflow-hidden shadow-sm"
        >
          <div className="bg-zinc-50 dark:bg-zinc-800/60 border-b border-zinc-200 dark:border-zinc-700 px-4 py-3 flex items-center justify-between">
            <h2 className="font-display font-bold text-xs uppercase tracking-wide text-zinc-800 dark:text-zinc-300 inline-flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t(language, 'navCommunities')}</span>
            </h2>
            <button
              type="button"
              onClick={onOpenCommunities}
              className="text-[11px] font-bold text-zinc-950 dark:text-white hover:underline inline-flex items-center gap-1 cursor-pointer"
            >
              <Plus className="w-3 h-3" aria-hidden="true" />
              <span>{t(language, 'viewCommunities')}</span>
            </button>
          </div>
          <div className="p-3 space-y-2">
            {communities.slice(0, 3).map((comm) => (
              <div
                key={comm.id}
                className="flex items-center justify-between gap-2 p-2.5 bg-zinc-50 dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-[3px]"
              >
                <div className="min-w-0">
                  <p className="text-xs font-bold text-zinc-950 dark:text-white truncate">
                    {comm.name}
                  </p>
                  <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                    {comm.universityShort} · {comm.memberCount.toLocaleString()}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onToggleJoinCommunity(comm.id)}
                  className={`px-2.5 py-1 text-[11px] font-bold rounded-[3px] border shrink-0 cursor-pointer inline-flex items-center gap-1 transition-colors ${
                    comm.joined
                      ? 'bg-blue-50 text-blue-700 border-blue-300 dark:bg-blue-950/40 dark:text-blue-300 dark:border-blue-800'
                      : 'bg-blue-600 text-white border-blue-600 hover:bg-blue-700'
                  }`}
                >
                  {comm.joined && <Check className="w-3 h-3" aria-hidden="true" />}
                  <span>{comm.joined ? 'Joined' : 'Join'}</span>
                </button>
              </div>
            ))}
          </div>
        </section>
      </aside>
    </div>
  );
};
