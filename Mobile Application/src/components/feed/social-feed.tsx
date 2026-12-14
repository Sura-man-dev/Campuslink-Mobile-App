import { Image } from 'expo-image';
import { router } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import { useMemo, useRef, useState, type ReactNode } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import { BrandLockup } from '@/components/brand-lockup';
import { UniversityFilter } from '@/components/feed/university-filter';
import { Colors, type AppColorScheme } from '@/constants/theme';
import { ETHIOPIAN_UNIVERSITIES } from '@/data/universities';
import { useTheme } from '@/hooks/use-theme';
import { useThemedStyles } from '@/hooks/use-themed-styles';

const blue = Colors.light.accent;
const blueSoft = Colors.light.accentSoft;
const ink = '#050505';
const muted = '#65676B';
const line = '#CED0D4';
const canvas = '#F0F2F5';
type CampusProfile = { name: string; department: string; universityId: string; email: string };

type Comment = { id: string; name: string; text: string };

type Post = {
  id: string;
  name: string;
  initials: string;
  meta: string;
  time: string;
  text: string;
  image?: string;
  imageLabel?: string;
  likes: number;
  universityId: string;
  comments: Comment[];
  shares: number;
};

const starterPosts: Post[] = [
  {
    id: 'maya',
    name: 'Maya Chen',
    initials: 'MC',
    meta: 'Computer Science · Year 2',
    time: '2h',
    text: 'Coding society is in the library project room at 4. Bring a laptop or just come meet people. First-years are welcome.',
    image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80',
    imageLabel: 'Students together on campus',
    likes: 48,
    shares: 3,
    universityId: 'aau',
    comments: [
      { id: 'c1', name: 'Sam Okafor', text: 'Saving a seat near the window.' },
      { id: 'c2', name: 'Amina Yusuf', text: 'Can I join even if I am not in CS?' },
    ],
  },
  {
    id: 'union',
    name: 'Student Union',
    initials: 'SU',
    meta: 'Campus page · Official',
    time: '5h',
    text: 'Friday film night is back in the union hall. Doors at 7. Bring a friend from your course.',
    image: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=1200&q=80',
    imageLabel: 'A campus film night',
    likes: 126,
    shares: 18,
    universityId: 'astu',
    comments: [{ id: 'c3', name: 'Noah Williams', text: 'What film is it this week?' }],
  },
  {
    id: 'sam',
    name: 'Sam Okafor',
    initials: 'SO',
    meta: 'Business · Year 1',
    time: '8h',
    text: 'Quiet study corner on the third floor of the north building, past the vending machines. Sharing it before exams take over.',
    likes: 31,
    shares: 6,
    universityId: 'ju',
    comments: [],
  },
];

const people = [
  { name: 'Amina Yusuf', meta: 'Law · Year 3', mutual: '8 mutual friends' },
  { name: 'Noah Williams', meta: 'Engineering · Year 1', mutual: '3 mutual friends' },
  { name: 'Priya Shah', meta: 'Design · Year 2', mutual: 'Lives in North Halls' },
];

const groups = [
  { name: 'Campus Coding Society', members: '1.2k members', detail: 'Weekly builds, beginner friendly' },
  { name: 'North Halls', members: '640 members', detail: 'Your hall, your neighbours' },
  { name: 'International Students', members: '2.4k members', detail: 'Meetups, advice, food' },
];

const alerts = [
  { id: 'a1', text: 'Maya Chen liked your post about the library room.', time: '12m' },
  { id: 'a2', text: 'Student Union invited you to Friday film night.', time: '1h' },
  { id: 'a3', text: 'Amina Yusuf sent you a friend request.', time: '3h' },
];

type SocialTab = 'home' | 'friends' | 'groups' | 'alerts' | 'menu';

type SocialFeedProps = {
  switcher: ReactNode;
  profile: CampusProfile;
  selectedUniversityId: string;
  onSelectUniversity: (universityId: string) => void;
  colorScheme: AppColorScheme;
  onChangeColorScheme: (scheme: AppColorScheme) => void;
};

export function SocialFeed({
  switcher,
  profile,
  colorScheme,
  onChangeColorScheme,
  selectedUniversityId,
  onSelectUniversity,
}: SocialFeedProps) {
  const colors = useTheme();
  const styles = useThemedStyles(baseStyles);
  const insets = useSafeAreaInsets();
  const [tab, setTab] = useState<SocialTab>('home');
  const [posts, setPosts] = useState(starterPosts);
  const [draft, setDraft] = useState('');
  const [liked, setLiked] = useState<string[]>([]);
  const [activePost, setActivePost] = useState<Post | null>(null);
  const [commentDraft, setCommentDraft] = useState('');
  const commentInputRef = useRef<TextInput>(null);
  const [notice, setNotice] = useState('');
  const [friends, setFriends] = useState<string[]>([]);
  const initials = profile.name.split(/\s+/).map((part) => part[0]).join('').slice(0, 2).toUpperCase() || 'CL';

  const visiblePosts = useMemo(
    () => posts.filter((post) => selectedUniversityId === 'all' || post.universityId === selectedUniversityId),
    [posts, selectedUniversityId]
  );
  const postCountsByUniversity = useMemo(
    () => posts.reduce<Record<string, number>>((counts, post) => {
      counts[post.universityId] = (counts[post.universityId] ?? 0) + 1;
      return counts;
    }, {}),
    [posts]
  );

  const profileUniversity = ETHIOPIAN_UNIVERSITIES.find((item) => item.id === profile.universityId);
  const activePostUniversity = ETHIOPIAN_UNIVERSITIES.find((item) => item.id === activePost?.universityId);

  const publish = () => {
    const text = draft.trim();
    if (!text) {
      setNotice('Write something for your campus first.');
      return;
    }
    setPosts((current) => [
      {
        id: `me-${Date.now()}`,
        name: profile.name,
        initials,
        meta: profile.department,
        time: 'Just now',
        text,
        likes: 0,
        shares: 0,
        universityId: profile.universityId,
        comments: [],
      },
      ...current,
    ]);
    setDraft('');
    setNotice('Posted to your student feed.');
    setTab('home');
  };

  const toggleLike = (id: string) => {
    setLiked((current) => (current.includes(id) ? current.filter((item) => item !== id) : [...current, id]));
  };

  const sharePost = (id: string) => {
    setPosts((current) => current.map((post) => (post.id === id ? { ...post, shares: post.shares + 1 } : post)));
    setActivePost((post) => (post?.id === id ? { ...post, shares: post.shares + 1 } : post));
    setNotice('Post shared with your campus community.');
  };

  const addComment = () => {
    const text = commentDraft.trim();
    if (!activePost || !text) return;
    const comment = { id: `${Date.now()}`, name: profile.name, text };
    setPosts((current) =>
      current.map((post) => (post.id === activePost.id ? { ...post, comments: [...post.comments, comment] } : post))
    );
    setActivePost((post) => (post ? { ...post, comments: [...post.comments, comment] } : post));
    setCommentDraft('');
  };

  if (activePost) {
    return (
      <SafeAreaView style={styles.commentModal} edges={['top']}>
        <View style={styles.commentHead}>
          <Pressable accessibilityRole="button" onPress={() => setActivePost(null)} style={styles.detailBackButton}>
            <SymbolView name={{ ios: 'chevron.left', android: 'arrow_back', web: 'arrow_back' }} size={18} tintColor={blue} />
            <Text style={styles.detailBackText}>Back to feed</Text>
          </Pressable>
          <Text style={styles.detailPageLabel}>POST DETAILS</Text>
        </View>
        <ScrollView contentContainerStyle={styles.commentList} showsVerticalScrollIndicator={false}>
          <View style={styles.detailPostAuthor}>
            <View style={styles.avatar}><Text style={styles.avatarText}>{activePost.initials}</Text></View>
            <View style={styles.postAuthor}>
              <Text style={styles.authorName}>{activePost.name}</Text>
              <Text style={styles.authorMeta}>{activePost.meta}</Text>
              <Text style={styles.authorMeta}>{activePostUniversity?.shortName ?? 'Campus'} · {activePost.time}</Text>
            </View>
            <Pressable accessibilityRole="button" onPress={() => {
              const authorName = activePost.name;
              setActivePost(null);
              router.push({ pathname: '/messages', params: { recipientName: authorName, context: 'Replying to your campus post' } });
            }} style={styles.messageAuthorButton}>
              <SymbolView name={{ ios: 'bubble.left.fill', android: 'chat', web: 'chat' }} size={16} tintColor={blue} />
              <Text style={styles.messageAuthorText}>Message</Text>
            </Pressable>
          </View>
          {activePost.image ? <Image source={{ uri: activePost.image }} style={styles.detailPostImage} contentFit="cover" accessibilityLabel={activePost.imageLabel} /> : null}
          <Text style={styles.detailPostText}>{activePost.text}</Text>
          <View style={styles.detailPostStats}>
            <Text style={styles.statText}>👍 {activePost.likes} likes</Text>
            <Text style={styles.statText}>{activePost.comments.length} comments · {activePost.shares} shares</Text>
          </View>
          <View style={styles.actions}>
            <Pressable accessibilityRole="button" onPress={() => toggleLike(activePost.id)} style={styles.action}>
              <SymbolView name={{ ios: 'hand.thumbsup.fill', android: 'thumb_up', web: 'thumb_up' }} size={17} tintColor={liked.includes(activePost.id) ? blue : muted} />
              <Text style={[styles.actionText, liked.includes(activePost.id) && styles.actionTextOn]}>{liked.includes(activePost.id) ? 'Liked' : 'Like'}</Text>
            </Pressable>
            <Pressable accessibilityRole="button" onPress={() => commentInputRef.current?.focus()} style={styles.action}>
              <SymbolView name={{ ios: 'bubble.left', android: 'chat_bubble_outline', web: 'chat_bubble_outline' }} size={17} tintColor={muted} />
              <Text style={styles.actionText}>Comment</Text>
            </Pressable>
            <Pressable accessibilityRole="button" onPress={() => sharePost(activePost.id)} style={styles.action}>
              <SymbolView name={{ ios: 'arrowshape.turn.up.right', android: 'share', web: 'share' }} size={17} tintColor={muted} />
              <Text style={styles.actionText}>Share</Text>
            </Pressable>
          </View>
          <Text style={styles.detailCommentsTitle}>Comments</Text>
          {activePost.comments.length ? activePost.comments.map((comment) => (
            <View key={comment.id} style={styles.commentBubble}>
              <Text style={styles.authorName}>{comment.name}</Text>
              <Text style={styles.postText}>{comment.text}</Text>
            </View>
          )) : <Text style={styles.authorMeta}>No comments yet. Start the thread.</Text>}
        </ScrollView>
        <View style={[styles.commentComposer, { paddingBottom: Math.max(insets.bottom, 12) }]}>
          <TextInput ref={commentInputRef} accessibilityLabel="Write a comment" onChangeText={setCommentDraft} placeholder="Write a comment…" placeholderTextColor={muted} style={styles.commentInput} value={commentDraft} />
          <Pressable accessibilityRole="button" onPress={addComment} style={styles.postButton}><Text style={styles.postButtonText}>Send</Text></Pressable>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          {switcher}
        </View>
        <View pointerEvents="box-none" style={styles.headerBrand}>
          <BrandLockup />
        </View>
        <View style={styles.headerRight}>
          <Pressable accessibilityRole="button" accessibilityLabel="Search students" onPress={() => setTab('friends')} style={styles.iconButton}>
            <SymbolView name={{ ios: 'magnifyingglass', android: 'search', web: 'search' }} size={18} tintColor={ink} />
          </Pressable>
          <Pressable accessibilityRole="button" accessibilityLabel="Messages" onPress={() => router.push('/messages')} style={styles.iconButton}>
            <SymbolView name={{ ios: 'bubble.left.and.bubble.right.fill', android: 'chat', web: 'chat' }} size={18} tintColor={ink} />
          </Pressable>
        </View>
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {tab === 'home' ? (
          <>
            <View style={styles.profileCard}>
              <View style={styles.profileAvatar}>
                <Text style={styles.profileAvatarText}>{initials}</Text>
                <View style={styles.onlineIndicator} />
              </View>
              <View style={styles.profileCopy}>
                <View style={styles.profileNameRow}>
                  <Text numberOfLines={1} style={styles.profileName}>{profile.name}</Text>
                  <View style={styles.studentBadge}>
                    <SymbolView name={{ ios: 'graduationcap.fill', android: 'school', web: 'school' }} size={13} tintColor={blue} />
                    <Text style={styles.studentBadgeText}>Student</Text>
                  </View>
                </View>
                <Text numberOfLines={1} style={styles.profileMeta}>{profile.department}</Text>
                <Text numberOfLines={1} style={styles.profileMeta}>{profile.email}</Text>
                <Text numberOfLines={1} style={styles.profileUniversity}>
                  {profileUniversity ? `${profileUniversity.shortName} · ${profileUniversity.name}` : 'Campus profile'}
                </Text>
              </View>
              <Pressable accessibilityRole="button" accessibilityLabel="Open profile" onPress={() => setTab('menu')} style={styles.profileEdit}>
                <SymbolView name={{ ios: 'chevron.right', android: 'chevron_right', web: 'chevron_right' }} size={16} tintColor={muted} />
              </Pressable>
            </View>
            <View style={styles.universitySection}>
              <View style={styles.universityIntro}>
                <Text style={styles.universityTitle}>Your university</Text>
                <Text style={styles.universityHint}>Choose a campus to tailor your feed</Text>
              </View>
              <UniversityFilter
                selectedUniversityId={selectedUniversityId}
                onSelectUniversity={onSelectUniversity}
                itemCounts={postCountsByUniversity}
              />
            </View>
            <View style={styles.composer}>
              <View style={styles.avatar}><Text style={styles.avatarText}>{initials}</Text></View>
              <TextInput
                accessibilityLabel="Create a post"
                onChangeText={setDraft}
                placeholder="What's happening on your campus today?"
                placeholderTextColor={muted}
                style={styles.composerInput}
                value={draft}
              />
              <Pressable accessibilityRole="button" onPress={publish} style={styles.postButton}>
                <Text style={styles.postButtonText}>Post</Text>
              </Pressable>
            </View>
            {notice ? <Text style={styles.notice}>{notice}</Text> : null}

            <View style={styles.card}>
              <Text style={styles.cardTitle}>People you may know</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.peopleRow}>
                {people.map((person) => {
                  const added = friends.includes(person.name);
                  return (
                    <View key={person.name} style={styles.personCard}>
                      <View style={styles.personAvatar}><Text style={styles.personAvatarText}>{person.name.slice(0, 1)}</Text></View>
                      <Text style={styles.personName}>{person.name}</Text>
                      <Text style={styles.personMeta}>{person.meta}</Text>
                      <Text style={styles.personMutual}>{person.mutual}</Text>
                      <Pressable
                        accessibilityRole="button"
                        onPress={() => setFriends((current) => (added ? current.filter((name) => name !== person.name) : [...current, person.name]))}
                        style={[styles.addFriend, added && styles.addFriendDone]}>
                        <Text style={[styles.addFriendText, added && styles.addFriendTextDone]}>{added ? 'Friends' : 'Add friend'}</Text>
                      </Pressable>
                    </View>
                  );
                })}
              </ScrollView>
            </View>

            {visiblePosts.map((post) => {
              const isLiked = liked.includes(post.id);
              const likeCount = post.likes + (isLiked ? 1 : 0);
              return (
                <View key={post.id} style={styles.post}>
                  <Pressable accessibilityRole="button" accessibilityLabel={`View post by ${post.name}`} onPress={() => setActivePost(post)} style={styles.postHead}>
                    <View style={styles.avatar}><Text style={styles.avatarText}>{post.initials}</Text></View>
                    <View style={styles.postAuthor}>
                      <Text style={styles.authorName}>{post.name}</Text>
                      <Text style={styles.authorMeta}>{post.meta}</Text>
                      <Text style={styles.postTime}>{post.time} · Students only</Text>
                    </View>
                  </Pressable>
                  <Pressable accessibilityRole="button" onPress={() => setActivePost(post)}>
                    <Text style={styles.postText}>{post.text}</Text>
                  </Pressable>
                  {post.image ? (
                    <Pressable accessibilityRole="button" accessibilityLabel="Open post details" onPress={() => setActivePost(post)}>
                      <Image source={{ uri: post.image }} style={styles.postImage} contentFit="cover" accessibilityLabel={post.imageLabel} />
                    </Pressable>
                  ) : null}
                  <View style={styles.postStats}>
                    <Text style={styles.statText}>{likeCount > 0 ? `👍 ${likeCount}` : 'Be the first to like'}</Text>
                    <Pressable accessibilityRole="button" onPress={() => setActivePost(post)}>
                      <Text style={styles.statText}>{post.comments.length} comments · {post.shares} shares</Text>
                    </Pressable>
                  </View>
                  <View style={styles.actions}>
                    <Pressable accessibilityRole="button" onPress={() => toggleLike(post.id)} style={styles.action}>
                      <SymbolView name={{ ios: isLiked ? 'hand.thumbsup.fill' : 'hand.thumbsup', android: 'thumb_up', web: 'thumb_up' }} size={18} tintColor={isLiked ? blue : muted} />
                      <Text style={[styles.actionText, isLiked && styles.actionTextOn]}>Like</Text>
                    </Pressable>
                    <Pressable accessibilityRole="button" onPress={() => setActivePost(post)} style={styles.action}>
                      <SymbolView name={{ ios: 'bubble.left', android: 'chat_bubble_outline', web: 'chat_bubble_outline' }} size={18} tintColor={muted} />
                      <Text style={styles.actionText}>Comment</Text>
                    </Pressable>
                    <Pressable accessibilityRole="button" onPress={() => setNotice('Share stays inside Campuslink.')} style={styles.action}>
                      <SymbolView name={{ ios: 'arrowshape.turn.up.right', android: 'share', web: 'share' }} size={18} tintColor={muted} />
                      <Text style={styles.actionText}>Share</Text>
                    </Pressable>
                  </View>
                  <Pressable accessibilityRole="button" onPress={() => setActivePost(post)} style={styles.viewPostButton}>
                    <Text style={styles.viewPostText}>View post details</Text>
                    <SymbolView name={{ ios: 'arrow.right', android: 'arrow_forward', web: 'arrow_forward' }} size={15} tintColor={blue} />
                  </Pressable>
                </View>
              );
            })}
            {visiblePosts.length === 0 ? (
              <View style={styles.emptyState}>
                <Text style={styles.emptyTitle}>No posts from this university yet</Text>
                <Pressable accessibilityRole="button" onPress={() => onSelectUniversity('all')}>
                  <Text style={styles.emptyAction}>Show all campuses</Text>
                </Pressable>
              </View>
            ) : null}
          </>
        ) : null}

        {tab === 'friends' ? (
          <View style={styles.card}>
            <Text style={styles.screenTitle}>Friends</Text>
            <Text style={styles.screenLead}>Students on your campus. Requests stay on this device for now.</Text>
            {people.map((person) => {
              const added = friends.includes(person.name);
              return (
                <View key={person.name} style={styles.listRow}>
                  <View style={styles.avatar}><Text style={styles.avatarText}>{person.name.slice(0, 1)}</Text></View>
                  <View style={styles.listCopy}>
                    <Text style={styles.authorName}>{person.name}</Text>
                    <Text style={styles.authorMeta}>{person.meta}</Text>
                  </View>
                  <Pressable
                    accessibilityRole="button"
                    onPress={() => setFriends((current) => (added ? current.filter((name) => name !== person.name) : [...current, person.name]))}
                    style={[styles.smallButton, added && styles.smallButtonQuiet]}>
                    <Text style={[styles.smallButtonText, added && styles.smallButtonTextQuiet]}>{added ? 'Friends' : 'Add'}</Text>
                  </Pressable>
                </View>
              );
            })}
          </View>
        ) : null}

        {tab === 'groups' ? (
          <View style={styles.card}>
            <Text style={styles.screenTitle}>Groups</Text>
            <Text style={styles.screenLead}>Societies and halls for students at Campuslink University.</Text>
            {groups.map((group) => (
              <Pressable key={group.name} accessibilityRole="button" onPress={() => setNotice(`You joined ${group.name}.`)} style={styles.groupRow}>
                <View style={styles.groupMark}><Text style={styles.groupMarkText}>{group.name.slice(0, 1)}</Text></View>
                <View style={styles.listCopy}>
                  <Text style={styles.authorName}>{group.name}</Text>
                  <Text style={styles.authorMeta}>{group.members}</Text>
                  <Text style={styles.personMutual}>{group.detail}</Text>
                </View>
                <Text style={styles.join}>Join</Text>
              </Pressable>
            ))}
            {notice ? <Text style={styles.notice}>{notice}</Text> : null}
          </View>
        ) : null}

        {tab === 'alerts' ? (
          <View style={styles.card}>
            <Text style={styles.screenTitle}>Notifications</Text>
            {alerts.map((alert) => (
              <View key={alert.id} style={styles.alertRow}>
                <View style={styles.alertDot} />
                <View style={styles.listCopy}>
                  <Text style={styles.postText}>{alert.text}</Text>
                  <Text style={styles.postTime}>{alert.time}</Text>
                </View>
              </View>
            ))}
          </View>
        ) : null}

        {tab === 'menu' ? (
          <View style={styles.card}>
            <View style={styles.menuProfile}>
              <View style={styles.menuAvatar}><Text style={styles.menuAvatarText}>{initials}</Text></View>
              <View>
                <Text style={styles.screenTitle}>{profile.name}</Text>
                <Text style={styles.authorMeta}>{profile.department}</Text>
                <Text style={styles.authorMeta}>{profile.email}</Text>
                <Text style={styles.personMutual}>{profileUniversity?.name ?? 'Campuslink'}</Text>
              </View>
            </View>
            <View style={styles.settingsRow}>
              <View style={styles.settingsCopy}>
                <Text style={styles.settingsTitle}>Appearance</Text>
                <Text style={styles.settingsDescription}>Choose a black or white theme</Text>
              </View>
              <View style={styles.themeControl}>
                <Text style={[styles.themeChoice, colorScheme === 'dark' && styles.themeChoiceActive]}>Black</Text>
                <Switch
                  accessibilityLabel="Use black theme"
                  onValueChange={(enabled) => onChangeColorScheme(enabled ? 'dark' : 'light')}
                  thumbColor={colors.surface}
                  trackColor={{ false: colors.backgroundSelected, true: colors.accent }}
                  value={colorScheme === 'dark'}
                />
                <Text style={[styles.themeChoice, colorScheme === 'light' && styles.themeChoiceActive]}>White</Text>
              </View>
            </View>
            <Text style={styles.bio}>Here for classmates, campus plans, and the occasional spare textbook.</Text>
            <View style={styles.statStrip}>
              <View style={styles.statBox}><Text style={styles.statNumber}>{posts.length}</Text><Text style={styles.statLabel}>Posts</Text></View>
              <View style={styles.statBox}><Text style={styles.statNumber}>{84 + friends.length}</Text><Text style={styles.statLabel}>Friends</Text></View>
              <View style={styles.statBox}><Text style={styles.statNumber}>3</Text><Text style={styles.statLabel}>Groups</Text></View>
            </View>
          </View>
        ) : null}
      </ScrollView>

      <View style={[styles.tabBar, { paddingBottom: Math.max(insets.bottom, 8) }]}>
        {(
          [
            ['home', 'Home', { ios: 'house.fill', android: 'home', web: 'home' }],
            ['friends', 'Friends', { ios: 'person.2.fill', android: 'group', web: 'group' }],
            ['groups', 'Groups', { ios: 'person.3.fill', android: 'groups', web: 'groups' }],
            ['alerts', 'Alerts', { ios: 'bell.fill', android: 'notifications', web: 'notifications' }],
            ['menu', 'Menu', { ios: 'line.3.horizontal', android: 'menu', web: 'menu' }],
          ] as const
        ).map(([id, label, icon]) => {
          const active = tab === id;
          return (
            <Pressable
              key={id}
              accessibilityRole="button"
              accessibilityLabel={label}
              accessibilityState={{ selected: active }}
              onPress={() => setTab(id)}
              style={styles.tab}>
              <SymbolView name={icon} size={22} tintColor={active ? blue : muted} />
            </Pressable>
          );
        })}
      </View>

    </SafeAreaView>
  );
}

const baseStyles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#FFFFFF' },
  header: {
    height: 56,
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: line,
  },
  headerLeft: { flexDirection: 'row', alignItems: 'center', width: 48 },
  headerBrand: { position: 'absolute', left: 0, right: 0, alignItems: 'center' },
  brandName: { color: ink, fontSize: 14, fontWeight: '800', marginLeft: 8 },
  headerRight: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  iconButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#E4E6EB',
    alignItems: 'center',
    justifyContent: 'center',
  },
  scroll: { flex: 1, backgroundColor: canvas },
  scrollContent: { paddingBottom: 18, gap: 8 },
  universitySection: { backgroundColor: '#FFFFFF', borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: line },
  profileCard: { marginHorizontal: 12, marginTop: 10, marginBottom: 8, padding: 12, borderRadius: 14, backgroundColor: '#F8FAFC', borderWidth: StyleSheet.hairlineWidth, borderColor: '#DCE3EC', flexDirection: 'row', alignItems: 'center', gap: 12 },
  profileAvatar: { width: 48, height: 48, borderRadius: 24, backgroundColor: '#4F46E5', alignItems: 'center', justifyContent: 'center' },
  profileAvatarText: { color: '#FFFFFF', fontSize: 15, fontWeight: '800' },
  onlineIndicator: { position: 'absolute', width: 12, height: 12, borderRadius: 6, right: 0, bottom: 0, borderWidth: 2, borderColor: '#F8FAFC', backgroundColor: '#22C55E' },
  profileCopy: { flex: 1, gap: 3 },
  profileNameRow: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: 7 },
  profileName: { color: ink, fontSize: 15, fontWeight: '800', flexShrink: 1 },
  studentBadge: { flexDirection: 'row', alignItems: 'center', gap: 3, paddingHorizontal: 7, paddingVertical: 3, borderRadius: 10, backgroundColor: '#EAF0FF' },
  studentBadgeText: { color: blue, fontSize: 10, fontWeight: '700' },
  profileMeta: { color: muted, fontSize: 12 },
  profileUniversity: { color: ink, fontSize: 12, fontWeight: '600', marginTop: 1 },
  profileEdit: { width: 30, height: 36, alignItems: 'center', justifyContent: 'center' },
  universityIntro: { paddingHorizontal: 14, paddingTop: 8 },
  universityTitle: { color: ink, fontSize: 15, fontWeight: '800' },
  universityHint: { color: muted, fontSize: 12, marginTop: 2 },
  composer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: '#FFFFFF',
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: blueSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { color: blue, fontWeight: '800', fontSize: 13 },
  composerInput: {
    flex: 1,
    minHeight: 40,
    borderRadius: 20,
    backgroundColor: '#F0F2F5',
    paddingHorizontal: 14,
    color: ink,
    fontSize: 15,
  },
  postButton: {
    minHeight: 36,
    paddingHorizontal: 12,
    borderRadius: 8,
    backgroundColor: blue,
    alignItems: 'center',
    justifyContent: 'center',
  },
  postButtonText: { color: '#FFFFFF', fontWeight: '700', fontSize: 14 },
  notice: { color: blue, fontSize: 13, paddingHorizontal: 16, paddingBottom: 4 },
  card: { backgroundColor: '#FFFFFF', paddingVertical: 12 },
  cardTitle: { color: ink, fontSize: 17, fontWeight: '800', paddingHorizontal: 12, marginBottom: 10 },
  peopleRow: { paddingHorizontal: 12, gap: 10 },
  personCard: {
    width: 160,
    borderWidth: 1,
    borderColor: '#E4E6EB',
    borderRadius: 10,
    padding: 10,
    alignItems: 'flex-start',
  },
  personAvatar: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: blueSoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  personAvatarText: { color: blue, fontSize: 24, fontWeight: '800' },
  personName: { color: ink, fontWeight: '800', fontSize: 15 },
  personMeta: { color: muted, fontSize: 12, marginTop: 2 },
  personMutual: { color: muted, fontSize: 12, marginTop: 4, marginBottom: 8 },
  addFriend: {
    alignSelf: 'stretch',
    minHeight: 34,
    borderRadius: 6,
    backgroundColor: blueSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addFriendDone: { backgroundColor: '#E4E6EB' },
  addFriendText: { color: blue, fontWeight: '700', fontSize: 13 },
  addFriendTextDone: { color: ink },
  post: { backgroundColor: '#FFFFFF', paddingTop: 12 },
  postHead: { flexDirection: 'row', paddingHorizontal: 12, alignItems: 'center' },
  postAuthor: { flex: 1, marginLeft: 10 },
  authorName: { color: ink, fontWeight: '800', fontSize: 15 },
  authorMeta: { color: muted, fontSize: 12, marginTop: 1 },
  postTime: { color: muted, fontSize: 12, marginTop: 1 },
  viewPostButton: { minHeight: 42, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: line, marginHorizontal: 8 },
  viewPostText: { color: blue, fontSize: 13, fontWeight: '800' },
  postText: { color: ink, fontSize: 15, lineHeight: 21, paddingHorizontal: 12, marginTop: 10 },
  postImage: { width: '100%', height: 220, marginTop: 10, backgroundColor: '#E4E6EB' },
  postStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  statText: { color: muted, fontSize: 13 },
  actions: {
    flexDirection: 'row',
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: line,
    marginHorizontal: 8,
  },
  emptyState: { alignItems: 'center', paddingHorizontal: 20, paddingVertical: 36, gap: 10, backgroundColor: '#FFFFFF' },
  emptyTitle: { color: ink, fontSize: 15, fontWeight: '700', textAlign: 'center' },
  emptyAction: { color: blue, fontSize: 13, fontWeight: '700' },
  action: { flex: 1, minHeight: 42, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6 },
  actionText: { color: muted, fontWeight: '700', fontSize: 13 },
  actionTextOn: { color: blue },
  screenTitle: { color: ink, fontSize: 22, fontWeight: '800', paddingHorizontal: 12 },
  screenLead: { color: muted, fontSize: 14, lineHeight: 20, paddingHorizontal: 12, marginTop: 4, marginBottom: 8 },
  listRow: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, paddingVertical: 10, gap: 10 },
  listCopy: { flex: 1 },
  smallButton: { minHeight: 34, paddingHorizontal: 12, borderRadius: 6, backgroundColor: blue, alignItems: 'center', justifyContent: 'center' },
  smallButtonQuiet: { backgroundColor: '#E4E6EB' },
  smallButtonText: { color: '#FFFFFF', fontWeight: '700' },
  smallButtonTextQuiet: { color: ink },
  groupRow: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, paddingVertical: 12, gap: 10 },
  groupMark: { width: 48, height: 48, borderRadius: 8, backgroundColor: blue, alignItems: 'center', justifyContent: 'center' },
  groupMarkText: { color: '#FFFFFF', fontWeight: '800', fontSize: 18 },
  join: { color: blue, fontWeight: '800' },
  alertRow: { flexDirection: 'row', gap: 10, paddingHorizontal: 12, paddingVertical: 12 },
  alertDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: blue, marginTop: 6 },
  menuProfile: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 12, marginBottom: 12 },
  menuAvatar: { width: 72, height: 72, borderRadius: 36, backgroundColor: blueSoft, alignItems: 'center', justifyContent: 'center' },
  menuAvatarText: { color: blue, fontSize: 24, fontWeight: '800' },
  bio: { color: ink, fontSize: 15, lineHeight: 21, paddingHorizontal: 12 },
  statStrip: { flexDirection: 'row', marginTop: 16, borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: line },
  statBox: { flex: 1, alignItems: 'center', paddingVertical: 14 },
  statNumber: { color: ink, fontSize: 18, fontWeight: '800' },
  statLabel: { color: muted, fontSize: 12, marginTop: 2 },
  settingsRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12, marginTop: 10, paddingHorizontal: 12, paddingVertical: 14, borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: line },
  settingsCopy: { flex: 1 },
  settingsTitle: { color: ink, fontSize: 15, fontWeight: '800' },
  settingsDescription: { color: muted, fontSize: 12, marginTop: 3 },
  themeControl: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  themeChoice: { color: muted, fontSize: 11, fontWeight: '600' },
  themeChoiceActive: { color: blue, fontWeight: '800' },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: line,
    paddingTop: 6,
  },
  tab: { flex: 1, alignItems: 'center', justifyContent: 'center', minHeight: 46 },
  commentModal: { flex: 1, backgroundColor: '#FFFFFF' },
  commentHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 8 },
  detailBackButton: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingVertical: 10 },
  detailBackText: { color: blue, fontSize: 13, fontWeight: '800' },
  detailPageLabel: { color: muted, fontSize: 10, fontWeight: '800', letterSpacing: 1, paddingRight: 12 },
  closeDark: { color: blue, fontWeight: '700', fontSize: 16, paddingRight: 16 },
  commentList: { padding: 16, gap: 12 },
  detailPostAuthor: { flexDirection: 'row', alignItems: 'center', gap: 9, marginBottom: 4 },
  messageAuthorButton: { minHeight: 36, flexDirection: 'row', alignItems: 'center', gap: 5, paddingHorizontal: 10, borderWidth: 1, borderColor: blueSoft, borderRadius: 18 },
  messageAuthorText: { color: blue, fontSize: 12, fontWeight: '800' },
  detailPostImage: { width: '100%', height: 250, borderRadius: 12, backgroundColor: '#E4E6EB' },
  detailPostText: { color: ink, fontSize: 16, lineHeight: 24 },
  detailPostStats: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 12, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: line },
  detailCommentsTitle: { color: ink, fontSize: 16, fontWeight: '800', marginTop: 6 },
  commentBubble: { backgroundColor: '#F0F2F5', borderRadius: 12, padding: 12 },
  commentComposer: { flexDirection: 'row', gap: 8, padding: 12, borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: line },
  commentInput: { flex: 1, minHeight: 42, borderRadius: 20, backgroundColor: '#F0F2F5', paddingHorizontal: 14, color: ink },
});
