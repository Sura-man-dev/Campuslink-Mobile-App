import React, { useRef, useState } from 'react';
import { ArrowLeft, Film, Image as ImageIcon, Send, Upload, X } from 'lucide-react';
import {
  ETHIOPIAN_UNIVERSITIES,
  HERO_CAMPUS_IMAGE,
  SOCIAL_CAREER_FAIR_IMAGE,
} from '../data/seedData';
import { getUniversityDisplayName, t } from '../i18n/translations';
import {
  AppLanguage,
  CampusCommunity,
  SampleVideoPreset,
  SocialTopic,
  UserProfile,
} from '../types/campus';
import { CampusVideoPlayer } from './CampusVideoPlayer';
import { UserAvatar } from './UserAvatar';

interface CreatePostViewProps {
  user: UserProfile;
  communities: CampusCommunity[];
  language: AppLanguage;
  initialMediaMode?: 'image' | 'video';
  onCancel: () => void;
  onPublishPost: (payload: {
    title: string;
    content: string;
    topic: Exclude<SocialTopic, 'All'>;
    universityId: string;
    communityName?: string;
    mediaUrl?: string;
    mediaType?: 'image' | 'video';
    videoPreset?: SampleVideoPreset;
    videoDurationSec?: number;
    mediaCaption?: string;
  }) => void;
}

const TOPICS: Array<Exclude<SocialTopic, 'All'>> = [
  'Campus News',
  'Student Life',
  'Internships',
  'Communities',
  'Events',
];

const SAMPLE_VIDEO_CLIPS: Array<{
  preset: SampleVideoPreset;
  label: string;
  durationSec: number;
}> = [
  {
    preset: 'robotics-drone',
    label: 'ASTU Robotics & Drone Telemetry Clip (0:18)',
    durationSec: 18,
  },
  {
    preset: 'campus-shuttle',
    label: 'Campus Evening Shuttle Loop Reel (0:24)',
    durationSec: 24,
  },
  {
    preset: 'career-expo',
    label: 'AAU 6 Kilo Career Expo Highlight (0:15)',
    durationSec: 15,
  },
];

export const CreatePostView: React.FC<CreatePostViewProps> = ({
  user,
  communities,
  language,
  initialMediaMode = 'image',
  onCancel,
  onPublishPost,
}) => {
  const [postMode, setPostMode] = useState<'image' | 'video'>(initialMediaMode);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [topic, setTopic] = useState<Exclude<SocialTopic, 'All'>>('Student Life');
  const [universityId, setUniversityId] = useState(user.universityId);
  const [communityName, setCommunityName] = useState('');
  const [mediaUrl, setMediaUrl] = useState<string | undefined>(undefined);
  const [videoPreset, setVideoPreset] = useState<SampleVideoPreset | undefined>(undefined);
  const [videoDurationSec, setVideoDurationSec] = useState<number>(18);
  const [mediaCaption, setMediaCaption] = useState('');
  const [error, setError] = useState('');

  const imageInputRef = useRef<HTMLInputElement>(null);
  const videoInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (
    e: React.ChangeEvent<HTMLInputElement>,
    kind: 'image' | 'video'
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const objectUrl = URL.createObjectURL(file);
    setPostMode(kind);
    setMediaUrl(objectUrl);
    setVideoPreset(undefined);
    setMediaCaption(file.name);
    e.target.value = '';
  };

  const hasAttachedMedia = Boolean(mediaUrl || (postMode === 'video' && videoPreset));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (content.trim().length < 6 && !hasAttachedMedia) {
      setError('Write at least 6 characters or attach a campus photo/video before publishing.');
      return;
    }
    setError('');
    onPublishPost({
      title: title.trim(),
      content: content.trim() || 'Shared a campus media update.',
      topic,
      universityId,
      communityName: communityName || undefined,
      mediaUrl,
      mediaType: hasAttachedMedia ? postMode : undefined,
      videoPreset: postMode === 'video' && !mediaUrl ? videoPreset : undefined,
      videoDurationSec: postMode === 'video' ? videoDurationSec : undefined,
      mediaCaption: mediaCaption.trim() || undefined,
    });
  };

  return (
    <div className="max-w-3xl mx-auto py-4 space-y-4">
      <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl px-5 py-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onCancel}
            aria-label="Back to Social Feed"
            className="p-2 rounded-xl bg-zinc-50 dark:bg-black border border-zinc-200 dark:border-zinc-800 text-zinc-950 dark:text-white hover:border-zinc-400 dark:hover:border-zinc-500 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h1 className="font-display font-bold text-lg text-zinc-950 dark:text-white">
              {t(language, 'createPostCta')}
            </h1>
            <p className="text-xs text-zinc-600 dark:text-zinc-400">
              {t(language, 'socialSubtitle')}
            </p>
          </div>
        </div>
        <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400 hidden sm:inline">
          {ETHIOPIAN_UNIVERSITIES.find((u) => u.id === universityId)?.shortName ?? 'AAU'}
        </span>
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl overflow-hidden"
      >
        <div className="px-5 py-3 bg-zinc-50 dark:bg-black border-b border-zinc-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <UserAvatar
              src={user.avatarUrl}
              name={user.name}
              initials={user.avatarInitials}
              size="sm"
            />
            <div>
              <p className="text-xs font-bold text-zinc-950 dark:text-white">{user.name}</p>
              <p className="text-[11px] text-zinc-500 dark:text-zinc-400">{user.handle}</p>
            </div>
          </div>

          <div className="inline-flex border border-zinc-200 dark:border-zinc-800 rounded-xl overflow-hidden">
            <button
              type="button"
              onClick={() => {
                setPostMode('image');
                setVideoPreset(undefined);
              }}
              className={`px-3.5 py-1.5 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                postMode === 'image'
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-zinc-600 hover:text-zinc-950 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:text-white'
              }`}
            >
              <ImageIcon className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t(language, 'mediaPhotos')}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setPostMode('video');
                if (mediaUrl && !videoPreset) {
                  setMediaUrl(undefined);
                }
              }}
              className={`px-3.5 py-1.5 text-xs font-bold inline-flex items-center gap-1.5 border-l border-zinc-200 dark:border-zinc-800 cursor-pointer transition-colors ${
                postMode === 'video'
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-zinc-600 hover:text-zinc-950 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:text-white'
              }`}
            >
              <Film className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t(language, 'mediaVideos')}</span>
            </button>
          </div>
        </div>

        <div className="p-5 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label
                htmlFor="cp-uni"
                className="block text-[11px] font-bold uppercase tracking-wide text-zinc-600 dark:text-zinc-400 mb-1"
              >
                {t(language, 'campusFilterLabel')}
              </label>
              <select
                id="cp-uni"
                value={universityId}
                onChange={(e) => setUniversityId(e.target.value)}
                className="w-full px-3 py-2 text-xs font-medium bg-zinc-50 dark:bg-black text-zinc-950 dark:text-white border border-zinc-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:border-zinc-950 dark:focus:border-white"
              >
                {ETHIOPIAN_UNIVERSITIES.map((uni) => (
                  <option key={uni.id} value={uni.id}>
                    {uni.shortName} — {getUniversityDisplayName(uni, language)}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="cp-topic"
                className="block text-[11px] font-bold uppercase tracking-wide text-zinc-600 dark:text-zinc-400 mb-1"
              >
                Category
              </label>
              <select
                id="cp-topic"
                value={topic}
                onChange={(e) => setTopic(e.target.value as Exclude<SocialTopic, 'All'>)}
                className="w-full px-3 py-2 text-xs font-medium bg-zinc-50 dark:bg-black text-zinc-950 dark:text-white border border-zinc-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:border-zinc-950 dark:focus:border-white"
              >
                {TOPICS.map((tp) => (
                  <option key={tp} value={tp}>
                    {tp}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="cp-comm"
                className="block text-[11px] font-bold uppercase tracking-wide text-zinc-600 dark:text-zinc-400 mb-1"
              >
                {t(language, 'navCommunities')}
              </label>
              <select
                id="cp-comm"
                value={communityName}
                onChange={(e) => setCommunityName(e.target.value)}
                className="w-full px-3 py-2 text-xs font-medium bg-zinc-50 dark:bg-black text-zinc-950 dark:text-white border border-zinc-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:border-zinc-950 dark:focus:border-white"
              >
                <option value="">Public Campus Feed</option>
                {communities.map((c) => (
                  <option key={c.id} value={c.name}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="cp-title"
              className="block text-xs font-bold text-zinc-700 dark:text-zinc-300 mb-1"
            >
              Headline (Optional)
            </label>
            <input
              id="cp-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. AAiT Robotics Demo or Safaricom Internship Tip"
              className="w-full px-3.5 py-2.5 text-sm font-semibold bg-zinc-50 dark:bg-black text-zinc-950 dark:text-white placeholder:text-zinc-500 border border-zinc-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:border-zinc-950 dark:focus:border-white"
            />
          </div>

          <div>
            <label
              htmlFor="cp-body"
              className="block text-xs font-bold text-zinc-700 dark:text-zinc-300 mb-1"
            >
              Description
            </label>
            <textarea
              id="cp-body"
              rows={4}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder={t(language, 'composerPlaceholder')}
              className="w-full px-3.5 py-2.5 text-sm bg-zinc-50 dark:bg-black text-zinc-950 dark:text-white placeholder:text-zinc-500 border border-zinc-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:border-zinc-950 dark:focus:border-white resize-none"
            />
          </div>

          <div className="p-4 bg-zinc-50 dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-xl space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold text-zinc-950 dark:text-white">
                {t(language, 'addPhotoVideo')}
              </span>
              {hasAttachedMedia && (
                <button
                  type="button"
                  onClick={() => {
                    setMediaUrl(undefined);
                    setVideoPreset(undefined);
                    setMediaCaption('');
                  }}
                  className="text-xs font-semibold text-zinc-500 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white inline-flex items-center gap-1 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Remove</span>
                </button>
              )}
            </div>

            <input
              ref={imageInputRef}
              type="file"
              accept="image/*"
              onChange={(e) => handleFileUpload(e, 'image')}
              className="hidden"
            />
            <input
              ref={videoInputRef}
              type="file"
              accept="video/*"
              onChange={(e) => handleFileUpload(e, 'video')}
              className="hidden"
            />

            {postMode === 'image' ? (
              <div className="space-y-3">
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => imageInputRef.current?.click()}
                    className="px-3.5 py-2 rounded-xl text-xs font-bold bg-blue-600 text-white hover:bg-blue-700 inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Upload Photo</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMediaUrl(SOCIAL_CAREER_FAIR_IMAGE);
                      setMediaCaption('AAU 6 Kilo Campus Career & Internship Expo');
                    }}
                    className="px-3 py-2 rounded-xl text-xs font-semibold bg-white dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200 border border-zinc-300 dark:border-zinc-700 hover:border-blue-600 dark:hover:border-blue-500 cursor-pointer"
                  >
                    + Career Expo Photo
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMediaUrl(HERO_CAMPUS_IMAGE);
                      setMediaCaption('Campus Courtyard & Study Commons');
                    }}
                    className="px-3 py-2 rounded-xl text-xs font-semibold bg-white dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200 border border-zinc-300 dark:border-zinc-700 hover:border-blue-600 dark:hover:border-blue-500 cursor-pointer"
                  >
                    + Courtyard Photo
                  </button>
                </div>

                {mediaUrl && (
                  <div className="border border-zinc-200 dark:border-zinc-800 rounded-xl overflow-hidden">
                    <img
                      src={mediaUrl}
                      alt={mediaCaption || 'Selected campus photo'}
                      referrerPolicy="no-referrer"
                      className="w-full max-h-80 object-cover"
                    />
                  </div>
                )}
              </div>
            ) : (
              <div className="space-y-3">
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => videoInputRef.current?.click()}
                    className="px-3.5 py-2 rounded-xl text-xs font-bold bg-blue-600 text-white hover:bg-blue-700 inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Upload Video (.mp4 / .webm)</span>
                  </button>

                  {SAMPLE_VIDEO_CLIPS.map((clip) => (
                    <button
                      key={clip.preset}
                      type="button"
                      onClick={() => {
                        setMediaUrl(undefined);
                        setVideoPreset(clip.preset);
                        setVideoDurationSec(clip.durationSec);
                        setMediaCaption(clip.label);
                      }}
                      className={`px-3 py-2 rounded-xl text-xs font-semibold border cursor-pointer transition-colors ${
                        videoPreset === clip.preset && !mediaUrl
                          ? 'bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300 border-blue-600 dark:border-blue-500'
                          : 'bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:border-zinc-800 hover:border-blue-500'
                      }`}
                    >
                      {clip.label}
                    </button>
                  ))}
                </div>

                {(mediaUrl || videoPreset) && (
                  <CampusVideoPlayer
                    mediaUrl={mediaUrl}
                    videoPreset={videoPreset}
                    durationSec={videoDurationSec}
                    viewsCount={1}
                    caption={mediaCaption}
                  />
                )}
              </div>
            )}

            {hasAttachedMedia && (
              <div>
                <label
                  htmlFor="cp-caption"
                  className="block text-[11px] text-zinc-600 dark:text-zinc-400 mb-1"
                >
                  Media Caption
                </label>
                <input
                  id="cp-caption"
                  type="text"
                  value={mediaCaption}
                  onChange={(e) => setMediaCaption(e.target.value)}
                  placeholder="Describe what's in this photo or video..."
                  className="w-full px-3 py-2 text-xs bg-white dark:bg-zinc-900 text-zinc-950 dark:text-white border border-zinc-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:border-zinc-950 dark:focus:border-white"
                />
              </div>
            )}
          </div>

          {error && <p className="text-xs text-red-600 dark:text-red-400 font-medium">{error}</p>}

          <div className="flex items-center justify-end gap-3 pt-3 border-t border-zinc-200 dark:border-zinc-800">
            <button
              type="button"
              onClick={onCancel}
              className="px-4 py-2 text-xs font-semibold text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white border border-zinc-200 dark:border-zinc-800 rounded-xl cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 text-xs font-bold bg-blue-600 text-white hover:bg-blue-700 rounded-xl inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t(language, 'createPostCta')}</span>
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};
