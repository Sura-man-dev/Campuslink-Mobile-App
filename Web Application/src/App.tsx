import { useEffect, useMemo, useState } from 'react';
import { AuthScreen } from './components/AuthScreen';
import { CallModal } from './components/CallModal';
import { CartDrawer } from './components/CartDrawer';
import { ChatView } from './components/ChatView';
import { CommunitiesView } from './components/CommunitiesView';
import { ConnectView } from './components/ConnectView';
import { CreatePostView } from './components/CreatePostView';
import { DesignSystemModal } from './components/DesignSystemModal';
import { HistoryView } from './components/HistoryView';
import { InternshipsView } from './components/InternshipsView';
import { LandingPage } from './components/LandingPage';
import { LostFoundView } from './components/LostFoundView';
import { MarketplaceView } from './components/MarketplaceView';
import { MessagesDrawer } from './components/MessagesDrawer';
import { MobileBottomBar } from './components/MobileBottomBar';
import { MoreView } from './components/MoreView';
import { NotificationsDrawer } from './components/NotificationsDrawer';
import { PersonProfileModal } from './components/PersonProfileModal';
import { PostDetailModal } from './components/PostDetailModal';
import { ProfileModal } from './components/ProfileModal';
import { SettingsModal } from './components/SettingsModal';
import { SocialFeedView } from './components/SocialFeedView';
import { WorkspaceHeader } from './components/WorkspaceHeader';
import { WorkspaceSidebar } from './components/WorkspaceSidebar';
import {
  DEMO_USERS,
  ETHIOPIAN_UNIVERSITIES,
  INITIAL_COMMUNITIES,
  INITIAL_CONVERSATIONS,
  INITIAL_INTERNSHIPS,
  INITIAL_LOST_FOUND_ITEMS,
  INITIAL_MARKETPLACE_ITEMS,
  INITIAL_NOTIFICATIONS,
  INITIAL_PEER_STUDENTS,
  INITIAL_SOCIAL_POSTS,
  VENDOR_STORES,
} from './data/seedData';
import {
  ActiveCallSession,
  AppLanguage,
  AppNotification,
  AppScreen,
  AppTheme,
  AuthTab,
  CampusCommunity,
  CartItem,
  ChatConversation,
  InternshipOpportunity,
  LostFoundItem,
  MarketplaceCategory,
  MarketplaceItem,
  PeerStudent,
  ProductAngleImage,
  SampleVideoPreset,
  SidebarSection,
  SocialPost,
  SocialTopic,
  UserProfile,
  WorkspaceMode,
} from './types/campus';
import { countUnreadNotifications, generateHandoverCode } from './utils/campusLogic';

export default function App() {
  const [screen, setScreen] = useState<AppScreen>('landing');
  const [authTab, setAuthTab] = useState<AuthTab>('login');
  const [currentUser, setCurrentUser] = useState<UserProfile>(DEMO_USERS.student);
  const [activeMode, setActiveMode] = useState<WorkspaceMode>('social');
  const [activeSection, setActiveSection] = useState<SidebarSection>('home');
  const [selectedUniversityId, setSelectedUniversityId] = useState<string>('all');
  const [createPostMediaMode, setCreatePostMediaMode] = useState<'image' | 'video'>('image');

  const [theme, setTheme] = useState<AppTheme>(() => {
    try {
      const saved = window.localStorage.getItem('campuslink-theme');
      return saved === 'light' || saved === 'dark' ? saved : 'dark';
    } catch {
      return 'dark';
    }
  });
  const [language, setLanguage] = useState<AppLanguage>(() => {
    try {
      const saved = window.localStorage.getItem('campuslink-lang');
      return saved === 'am' || saved === 'en' ? saved : 'en';
    } catch {
      return 'en';
    }
  });
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  // Domain state
  const [posts, setPosts] = useState<SocialPost[]>(INITIAL_SOCIAL_POSTS);
  const [communities, setCommunities] = useState<CampusCommunity[]>(INITIAL_COMMUNITIES);
  const [internships, setInternships] = useState<InternshipOpportunity[]>(INITIAL_INTERNSHIPS);
  const [marketItems, setMarketItems] = useState<MarketplaceItem[]>(INITIAL_MARKETPLACE_ITEMS);
  const [lostFoundItems, setLostFoundItems] = useState<LostFoundItem[]>(INITIAL_LOST_FOUND_ITEMS);
  const [conversations, setConversations] = useState<ChatConversation[]>(INITIAL_CONVERSATIONS);
  const [peers, setPeers] = useState<PeerStudent[]>(INITIAL_PEER_STUDENTS);
  const [notifications, setNotifications] = useState<AppNotification[]>(INITIAL_NOTIFICATIONS);
  const [cart, setCart] = useState<CartItem[]>([]);

  // Overlays & Triggers
  const [messagesOpen, setMessagesOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [activeChatId, setActiveChatId] = useState<string | null>(INITIAL_CONVERSATIONS[0]?.id ?? null);
  const [cartOpen, setCartOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [viewedPersonId, setViewedPersonId] = useState<string | null>(null);
  const [selectedPostId, setSelectedPostId] = useState<string | null>(null);
  const [activeCall, setActiveCall] = useState<ActiveCallSession | null>(null);
  const [designSystemOpen, setDesignSystemOpen] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [sellSignal, setSellSignal] = useState(0);
  const [reportSignal, setReportSignal] = useState(0);
  const [deepProductId, setDeepProductId] = useState<string | null>(null);
  const [deepLostFoundId, setDeepLostFoundId] = useState<string | null>(null);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    try {
      window.localStorage.setItem('campuslink-theme', theme);
    } catch {
      // ignore storage quota / privacy mode errors
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = language === 'am' ? 'am' : 'en';
    try {
      window.localStorage.setItem('campuslink-lang', language);
    } catch {
      // ignore storage quota / privacy mode errors
    }
  }, [language]);

  // Support ?autostart=1 to jump straight into demo workspace
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('autostart') === '1') {
      setCurrentUser(DEMO_USERS.student);
      setScreen('workspace');
    }
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [activeMode, activeSection]);

  const unreadMessagesCount = useMemo(
    () => conversations.reduce((sum, c) => sum + c.unreadCount, 0),
    [conversations]
  );

  const unreadNotificationsCount = useMemo(
    () => countUnreadNotifications(notifications),
    [notifications]
  );

  const pendingConnectionsCount = useMemo(
    () => peers.filter((p) => !p.connected).length,
    [peers]
  );

  const cartItemCount = useMemo(
    () => cart.reduce((sum, entry) => sum + entry.quantity, 0),
    [cart]
  );

  const selectedPost = useMemo(
    () => (selectedPostId ? posts.find((p) => p.id === selectedPostId) ?? null : null),
    [selectedPostId, posts]
  );

  const viewedPerson = useMemo(() => {
    if (!viewedPersonId) return null;
    const foundPeer = peers.find((p) => p.id === viewedPersonId);
    if (foundPeer) return foundPeer;

    const authoredPost = posts.find((p) => p.authorId === viewedPersonId);
    if (authoredPost) {
      return {
        id: authoredPost.authorId,
        name: authoredPost.authorName,
        handle: authoredPost.authorHandle,
        avatarInitials: authoredPost.authorName.slice(0, 2).toUpperCase(),
        avatarUrl: authoredPost.authorAvatarUrl,
        universityId: authoredPost.universityId,
        universityShort: authoredPost.universityShort,
        department: authoredPost.authorRole === 'vendor' ? 'Verified Campus Partner' : 'Campus Member',
        academicYear: authoredPost.universityShort,
        skills: [authoredPost.topic],
        bio: `Active member at ${authoredPost.universityShort} on CampusLink.`,
        mutualConnections: 5,
        connected: false,
        verified: true,
      } satisfies PeerStudent;
    }

    if (viewedPersonId === currentUser.id) {
      return {
        id: currentUser.id,
        name: currentUser.name,
        handle: currentUser.handle,
        avatarInitials: currentUser.avatarInitials,
        avatarUrl: currentUser.avatarUrl,
        universityId: currentUser.universityId,
        universityShort:
          ETHIOPIAN_UNIVERSITIES.find((u) => u.id === currentUser.universityId)?.shortName ?? 'AAU',
        department: currentUser.departmentOrCategory,
        academicYear: currentUser.studentOrLicenseId,
        skills: ['CampusLink Member'],
        bio: currentUser.bio,
        mutualConnections: peers.filter((p) => p.connected).length,
        connected: true,
        verified: currentUser.verified,
      } satisfies PeerStudent;
    }

    return null;
  }, [viewedPersonId, peers, posts, currentUser]);

  const handleSwitchMode = (mode: WorkspaceMode) => {
    setActiveMode(mode);
    setActiveSection('home');
  };

  const handleDemoLogin = (targetMode: WorkspaceMode = 'social') => {
    setCurrentUser(DEMO_USERS.student);
    setActiveMode(targetMode);
    setActiveSection('home');
    setSelectedUniversityId('all');
    setScreen('workspace');
  };

  const handleSidebarPrimaryAction = () => {
    if (activeMode === 'marketplace') {
      setActiveSection('home');
      setSellSignal((s) => s + 1);
      return;
    }
    if (activeMode === 'lostfound') {
      setActiveSection('home');
      setReportSignal((s) => s + 1);
      return;
    }
    setCreatePostMediaMode('image');
    setActiveSection('create-post');
  };

  const handleOpenConversation = (
    participantId: string,
    participantName: string,
    universityShort: string,
    contextTag: string,
    openFullChat = false
  ) => {
    const existing = conversations.find((c) => c.participantId === participantId);
    if (existing) {
      setConversations((prev) =>
        prev.map((c) => (c.id === existing.id ? { ...c, unreadCount: 0 } : c))
      );
      setActiveChatId(existing.id);
      if (openFullChat && activeMode === 'social') {
        setActiveSection('chat');
      } else {
        setMessagesOpen(true);
      }
      return;
    }

    const peerAvatar = peers.find((p) => p.id === participantId)?.avatarUrl;
    const newChat: ChatConversation = {
      id: `chat-${Date.now()}`,
      participantId,
      participantName,
      participantAvatarUrl: peerAvatar,
      participantRole: participantId.startsWith('vendor') ? 'vendor' : 'student',
      participantUniversity: universityShort,
      contextTag,
      unreadCount: 0,
      messages: [
        {
          id: `msg-${Date.now()}`,
          senderId: participantId,
          senderName: participantName,
          text: `Selam ${currentUser.name.split(' ')[0]}! Feel free to send your question about "${contextTag}".`,
          sentAt: 'Just now',
          isMine: false,
        },
      ],
    };
    setConversations((prev) => [newChat, ...prev]);
    setActiveChatId(newChat.id);
    if (openFullChat && activeMode === 'social') {
      setActiveSection('chat');
    } else {
      setMessagesOpen(true);
    }
  };

  const handleStartCall = (params: {
    participantId: string;
    participantName: string;
    participantAvatarUrl?: string;
    participantUniversity: string;
    contextTag: string;
    callType: 'audio' | 'video';
  }) => {
    const resolvedAvatar =
      params.participantAvatarUrl ?? peers.find((p) => p.id === params.participantId)?.avatarUrl;
    setMessagesOpen(false);
    setActiveCall({
      id: `call-${Date.now()}`,
      participantId: params.participantId,
      participantName: params.participantName,
      participantAvatarUrl: resolvedAvatar,
      participantUniversity: params.participantUniversity,
      contextTag: params.contextTag,
      callType: params.callType,
    });
  };

  const handleEndCall = (call: ActiveCallSession, durationLabel: string) => {
    setActiveCall(null);
    const nowTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const summaryText = `${call.callType === 'video' ? 'Video call' : 'Voice call'} ended (${durationLabel})`;

    setConversations((prev) => {
      const existing = prev.find((c) => c.participantId === call.participantId);
      if (existing) {
        return prev.map((c) =>
          c.id === existing.id
            ? {
                ...c,
                messages: [
                  ...c.messages,
                  {
                    id: `m-${Date.now()}`,
                    senderId: currentUser.id,
                    senderName: currentUser.name,
                    text: summaryText,
                    sentAt: nowTime,
                    isMine: true,
                  },
                ],
              }
            : c
        );
      }
      const created: ChatConversation = {
        id: `chat-${Date.now()}`,
        participantId: call.participantId,
        participantName: call.participantName,
        participantAvatarUrl: call.participantAvatarUrl,
        participantRole: call.participantId.startsWith('vendor') ? 'vendor' : 'student',
        participantUniversity: call.participantUniversity,
        contextTag: call.contextTag,
        unreadCount: 0,
        messages: [
          {
            id: `m-${Date.now()}`,
            senderId: currentUser.id,
            senderName: currentUser.name,
            text: summaryText,
            sentAt: nowTime,
            isMine: true,
          },
        ],
      };
      return [created, ...prev];
    });
  };

  const handleSendMessage = (conversationId: string, text: string) => {
    const nowTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setConversations((prev) =>
      prev.map((c) =>
        c.id === conversationId
          ? {
              ...c,
              unreadCount: 0,
              messages: [
                ...c.messages,
                {
                  id: `m-${Date.now()}`,
                  senderId: currentUser.id,
                  senderName: currentUser.name,
                  text,
                  sentAt: nowTime,
                  isMine: true,
                },
              ],
            }
          : c
      )
    );
  };

  // Social handlers
  const handleCreatePost = (payload: {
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
  }) => {
    const uni =
      ETHIOPIAN_UNIVERSITIES.find((u) => u.id === payload.universityId) ??
      ETHIOPIAN_UNIVERSITIES[0];
    const newPost: SocialPost = {
      id: `post-${Date.now()}`,
      authorId: currentUser.id,
      authorName: currentUser.name,
      authorHandle: currentUser.handle,
      authorAvatarUrl: currentUser.avatarUrl,
      authorRole: currentUser.role,
      universityId: uni.id,
      universityShort: uni.shortName,
      topic: payload.topic,
      communityName: payload.communityName,
      title: payload.title || undefined,
      content: payload.content,
      mediaUrl: payload.mediaUrl,
      mediaType: payload.mediaType,
      videoPreset: payload.videoPreset,
      videoDurationSec: payload.videoDurationSec,
      viewsCount: payload.mediaType === 'video' ? 1 : undefined,
      mediaCaption: payload.mediaCaption,
      createdAt: 'Just now',
      timestampMs: Date.now(),
      likes: 0,
      likedByMe: false,
      reposts: 0,
      repostedByMe: false,
      bookmarkedByMe: false,
      comments: [],
    };
    setPosts((prev) => [newPost, ...prev]);
    setActiveSection('home');
  };

  const handleToggleLikePost = (postId: string) => {
    setPosts((prev) =>
      prev.map((p) =>
        p.id === postId
          ? {
              ...p,
              likedByMe: !p.likedByMe,
              likes: p.likedByMe ? p.likes - 1 : p.likes + 1,
            }
          : p
      )
    );
  };

  const handleToggleSharePost = (postId: string) => {
    setPosts((prev) =>
      prev.map((p) =>
        p.id === postId
          ? {
              ...p,
              repostedByMe: !p.repostedByMe,
              reposts: p.repostedByMe ? p.reposts - 1 : p.reposts + 1,
            }
          : p
      )
    );
  };

  const handleToggleBookmarkPost = (postId: string) => {
    setPosts((prev) =>
      prev.map((p) => (p.id === postId ? { ...p, bookmarkedByMe: !p.bookmarkedByMe } : p))
    );
  };

  const handleAddCommentPost = (postId: string, content: string) => {
    setPosts((prev) =>
      prev.map((p) =>
        p.id === postId
          ? {
              ...p,
              comments: [
                ...p.comments,
                {
                  id: `c-${Date.now()}`,
                  authorId: currentUser.id,
                  authorName: currentUser.name,
                  authorHandle: currentUser.handle,
                  authorAvatarUrl: currentUser.avatarUrl,
                  universityShort:
                    ETHIOPIAN_UNIVERSITIES.find((u) => u.id === currentUser.universityId)
                      ?.shortName ?? 'AAU',
                  content,
                  createdAt: 'Just now',
                },
              ],
            }
          : p
      )
    );
  };

  const handleCreateCommunity = (payload: {
    name: string;
    universityId: string;
    category: CampusCommunity['category'];
    description: string;
  }) => {
    const uni = ETHIOPIAN_UNIVERSITIES.find((u) => u.id === payload.universityId);
    const created: CampusCommunity = {
      id: `comm-${Date.now()}`,
      name: payload.name,
      universityId: payload.universityId,
      universityShort: uni?.shortName ?? 'All Campuses',
      category: payload.category,
      memberCount: 1,
      joined: true,
      description: payload.description,
      creatorName: currentUser.name,
    };
    setCommunities((prev) => [created, ...prev]);
  };

  // Marketplace handlers
  const handleAddToCart = (item: MarketplaceItem, qtyToAdd = 1) => {
    setCart((prev) => {
      const existing = prev.find((e) => e.item.id === item.id);
      if (existing) {
        return prev.map((e) =>
          e.item.id === item.id ? { ...e, quantity: e.quantity + qtyToAdd } : e
        );
      }
      return [...prev, { item, quantity: qtyToAdd }];
    });
    setCartOpen(true);
  };

  const handleCreateListing = (payload: {
    title: string;
    description: string;
    priceEtb: number;
    category: Exclude<MarketplaceCategory, 'All'>;
    condition: MarketplaceItem['condition'];
    universityId: string;
    unitLabel: string;
    imageUrl?: string;
    galleryAngles?: ProductAngleImage[];
  }) => {
    const uni =
      ETHIOPIAN_UNIVERSITIES.find((u) => u.id === payload.universityId) ??
      ETHIOPIAN_UNIVERSITIES[0];
    const newItem: MarketplaceItem = {
      id: `mkt-${Date.now()}`,
      title: payload.title,
      description: payload.description,
      priceEtb: payload.priceEtb,
      unitLabel: payload.unitLabel,
      minOrderQty: 1,
      category: payload.category,
      sellerType: currentUser.role,
      sellerId: currentUser.id,
      sellerName: currentUser.name,
      sellerVerified: currentUser.verified,
      universityId: uni.id,
      universityShort: uni.shortName,
      condition: payload.condition,
      stockStatus: currentUser.role === 'vendor' ? 'In Stock' : 'Single Item',
      imageUrl: payload.imageUrl,
      galleryAngles: payload.galleryAngles,
      visualAccent: currentUser.role === 'vendor' ? 'teal' : 'slate',
      createdAt: 'Just now',
    };
    setMarketItems((prev) => [newItem, ...prev]);
  };

  // Lost & Found handlers
  const handleReportLostFound = (payload: {
    status: 'lost' | 'found';
    title: string;
    description: string;
    category: LostFoundItem['category'];
    zoneId: string;
    locationDetail: string;
    universityId: string;
    incidentDateTime: string;
    distinguishingMarks?: string;
    contactPhone?: string;
    imageUrl?: string;
    dropoffPoint: string;
    rewardEtb?: number;
  }) => {
    const uni =
      ETHIOPIAN_UNIVERSITIES.find((u) => u.id === payload.universityId) ??
      ETHIOPIAN_UNIVERSITIES[0];
    const code = generateHandoverCode(uni.shortName, Date.now());
    const newReport: LostFoundItem = {
      id: `lf-${Date.now()}`,
      status: payload.status,
      title: payload.title,
      description: payload.description,
      category: payload.category,
      universityId: uni.id,
      universityShort: uni.shortName,
      zoneId: payload.zoneId,
      locationDetail: payload.locationDetail,
      incidentDateTime: payload.incidentDateTime,
      distinguishingMarks: payload.distinguishingMarks,
      contactPhone: payload.contactPhone,
      imageUrl: payload.imageUrl,
      reportedById: currentUser.id,
      reportedByName: currentUser.name,
      reportedAt: 'Just now',
      rewardEtb: payload.rewardEtb,
      handoverCode: code,
      dropoffPoint: payload.dropoffPoint,
      visualTone: payload.status === 'found' ? 'teal' : 'amber',
    };
    setLostFoundItems((prev) => [newReport, ...prev]);
  };

  const handleSelectNotification = (notif: AppNotification) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === notif.id ? { ...n, unread: false } : n))
    );
    setNotificationsOpen(false);
    setActiveMode(notif.targetMode);
    setActiveSection('home');
    if (notif.targetPostId) {
      setSelectedPostId(notif.targetPostId);
    }
    if (notif.targetProductId) {
      setDeepProductId(notif.targetProductId);
    }
    if (notif.targetLostFoundId) {
      setDeepLostFoundId(notif.targetLostFoundId);
    }
  };

  return (
    <>
      {screen === 'landing' && (
        <LandingPage
          language={language}
          onOpenAuth={(tab) => {
            setAuthTab(tab);
            setScreen('auth');
          }}
          onDemoLogin={(mode) => handleDemoLogin(mode ?? 'social')}
          onOpenDesignSystem={() => setDesignSystemOpen(true)}
          onOpenSettings={() => setSettingsOpen(true)}
        />
      )}

      {screen === 'auth' && (
        <AuthScreen
          language={language}
          initialTab={authTab}
          onBackToLanding={() => setScreen('landing')}
          onOpenSettings={() => setSettingsOpen(true)}
          onAuthenticated={(user) => {
            setCurrentUser(user);
            setSelectedUniversityId(user.universityId);
            setActiveSection('home');
            setScreen('workspace');
          }}
        />
      )}

      {screen === 'workspace' && (
        <div className="min-h-screen pb-20 lg:pb-10 flex flex-col bg-zinc-50 dark:bg-black text-zinc-950 dark:text-zinc-100">
          <WorkspaceHeader
            user={currentUser}
            activeMode={activeMode}
            language={language}
            unreadNotificationsCount={unreadNotificationsCount}
            unreadMessagesCount={unreadMessagesCount}
            cartItemCount={cartItemCount}
            onSelectMode={handleSwitchMode}
            onOpenMobileSidebar={() => setMobileSidebarOpen(true)}
            onOpenNotifications={() => setNotificationsOpen(true)}
            onOpenMessages={() => setMessagesOpen(true)}
            onOpenCart={() => setCartOpen(true)}
            onOpenProfile={() => setProfileOpen(true)}
            onOpenSettings={() => setSettingsOpen(true)}
            onOpenDesignSystem={() => setDesignSystemOpen(true)}
          />

          {activeMode === 'social' ? (
            <div className="max-w-[1440px] w-full mx-auto flex flex-1">
              <WorkspaceSidebar
                user={currentUser}
                activeMode={activeMode}
                activeSection={activeSection}
                language={language}
                collapsed={sidebarCollapsed}
                onToggleCollapse={() => setSidebarCollapsed((c) => !c)}
                unreadMessagesCount={unreadMessagesCount}
                pendingConnectionsCount={pendingConnectionsCount}
                communitiesCount={communities.length}
                internshipsCount={internships.length}
                mobileOpen={mobileSidebarOpen}
                onSelectSection={setActiveSection}
                onSelectMode={handleSwitchMode}
                onPrimaryAction={handleSidebarPrimaryAction}
                onOpenProfile={() => setProfileOpen(true)}
                onOpenSettings={() => setSettingsOpen(true)}
                onCloseMobile={() => setMobileSidebarOpen(false)}
              />

              <main className="flex-1 min-w-0 px-3 sm:px-6">
                <div key={`${activeSection}-social`} className="campus-mode-enter">
                  {activeSection === 'home' && (
                    <SocialFeedView
                      user={currentUser}
                      posts={posts}
                      communities={communities}
                      internships={internships}
                      selectedUniversityId={selectedUniversityId}
                      language={language}
                      onSelectUniversity={setSelectedUniversityId}
                      onOpenCreatePost={(mode) => {
                        setCreatePostMediaMode(mode ?? 'image');
                        setActiveSection('create-post');
                      }}
                      onOpenPostDetail={(post) => setSelectedPostId(post.id)}
                      onToggleLike={handleToggleLikePost}
                      onToggleShare={handleToggleSharePost}
                      onAddComment={handleAddCommentPost}
                      onViewPersonProfile={(authorId) => setViewedPersonId(authorId)}
                      onMessageAuthor={(id, name, uni, ctx) =>
                        handleOpenConversation(id, name, uni, ctx)
                      }
                      onOpenCommunities={() => setActiveSection('communities')}
                      onOpenInternships={() => setActiveSection('internships')}
                      onToggleJoinCommunity={(commId) =>
                        setCommunities((prev) =>
                          prev.map((c) =>
                            c.id === commId
                              ? {
                                  ...c,
                                  joined: !c.joined,
                                  memberCount: c.joined ? c.memberCount - 1 : c.memberCount + 1,
                                }
                              : c
                          )
                        )
                      }
                    />
                  )}

                  {activeSection === 'create-post' && (
                    <CreatePostView
                      user={currentUser}
                      communities={communities}
                      language={language}
                      initialMediaMode={createPostMediaMode}
                      onCancel={() => setActiveSection('home')}
                      onPublishPost={handleCreatePost}
                    />
                  )}

                  {activeSection === 'communities' && (
                    <div className="py-4">
                      <CommunitiesView
                        language={language}
                        communities={communities}
                        selectedUniversityId={selectedUniversityId}
                        userUniversityId={currentUser.universityId}
                        onSelectUniversity={setSelectedUniversityId}
                        onToggleJoin={(commId) =>
                          setCommunities((prev) =>
                            prev.map((c) =>
                              c.id === commId
                                ? {
                                    ...c,
                                    joined: !c.joined,
                                    memberCount: c.joined ? c.memberCount - 1 : c.memberCount + 1,
                                  }
                                : c
                            )
                          )
                        }
                        onCreateCommunity={handleCreateCommunity}
                      />
                    </div>
                  )}

                  {activeSection === 'connect' && (
                    <div className="py-4">
                      <ConnectView
                        language={language}
                        peers={peers}
                        selectedUniversityId={selectedUniversityId}
                        onSelectUniversity={setSelectedUniversityId}
                        onToggleConnect={(peerId) =>
                          setPeers((prev) =>
                            prev.map((p) =>
                              p.id === peerId ? { ...p, connected: !p.connected } : p
                            )
                          )
                        }
                        onMessagePeer={(peer) =>
                          handleOpenConversation(
                            peer.id,
                            peer.name,
                            peer.universityShort,
                            `Friend Connect · ${peer.department}`,
                            true
                          )
                        }
                        onCallPeer={(peer) =>
                          handleStartCall({
                            participantId: peer.id,
                            participantName: peer.name,
                            participantAvatarUrl: peer.avatarUrl,
                            participantUniversity: `${peer.universityShort} · ${peer.department}`,
                            contextTag: 'Peer Direct Call',
                            callType: 'audio',
                          })
                        }
                        onViewPersonProfile={(peerId) => setViewedPersonId(peerId)}
                      />
                    </div>
                  )}

                  {activeSection === 'chat' && (
                    <div className="py-4">
                      <ChatView
                        language={language}
                        conversations={conversations}
                        activeConversationId={activeChatId}
                        onSelectConversation={(id) => {
                          setActiveChatId(id);
                          setConversations((prev) =>
                            prev.map((c) => (c.id === id ? { ...c, unreadCount: 0 } : c))
                          );
                        }}
                        onSendMessage={handleSendMessage}
                        onStartCall={(chat, callType) =>
                          handleStartCall({
                            participantId: chat.participantId,
                            participantName: chat.participantName,
                            participantAvatarUrl: chat.participantAvatarUrl,
                            participantUniversity: chat.participantUniversity,
                            contextTag: chat.contextTag,
                            callType,
                          })
                        }
                      />
                    </div>
                  )}

                  {activeSection === 'internships' && (
                    <div className="py-4">
                      <InternshipsView
                        language={language}
                        internships={internships}
                        selectedUniversityId={selectedUniversityId}
                        onSelectUniversity={setSelectedUniversityId}
                        onToggleApply={(internshipId) =>
                          setInternships((prev) =>
                            prev.map((item) =>
                              item.id === internshipId
                                ? { ...item, applied: !item.applied }
                                : item
                            )
                          )
                        }
                        onAskAboutInternship={(item) =>
                          handleOpenConversation(
                            'user-dawit',
                            'Dawit Bekele',
                            item.universityShort,
                            `Internship · ${item.title}`
                          )
                        }
                      />
                    </div>
                  )}

                  {activeSection === 'history' && (
                    <div className="py-4">
                      <HistoryView
                        language={language}
                        userId={currentUser.id}
                        posts={posts}
                        marketItems={marketItems}
                        lostFoundItems={lostFoundItems}
                        onSwitchToMode={handleSwitchMode}
                      />
                    </div>
                  )}

                  {activeSection === 'more' && (
                    <div className="py-4">
                      <MoreView
                        user={currentUser}
                        theme={theme}
                        language={language}
                        sidebarCollapsed={sidebarCollapsed}
                        onChangeTheme={setTheme}
                        onChangeLanguage={setLanguage}
                        onToggleSidebarCollapsed={setSidebarCollapsed}
                        onSelectMode={handleSwitchMode}
                        onOpenSettings={() => setSettingsOpen(true)}
                        onOpenDesignSystem={() => setDesignSystemOpen(true)}
                        onOpenProfile={() => setProfileOpen(true)}
                        onSignOut={() => setScreen('landing')}
                      />
                    </div>
                  )}
                </div>
              </main>
            </div>
          ) : (
            <main className="max-w-[1440px] w-full mx-auto flex-1 px-4 sm:px-6 lg:px-8 py-6">
              <div key={activeMode} className="campus-mode-enter">
                {activeMode === 'marketplace' && (
                  <MarketplaceView
                    user={currentUser}
                    items={marketItems}
                    vendors={VENDOR_STORES}
                    selectedUniversityId={selectedUniversityId}
                    language={language}
                    openSellSignal={sellSignal}
                    initialProductId={deepProductId}
                    onClearInitialProduct={() => setDeepProductId(null)}
                    onSelectUniversity={setSelectedUniversityId}
                    onOpenSettings={() => setSettingsOpen(true)}
                    onAddToCart={handleAddToCart}
                    onCreateListing={handleCreateListing}
                    onMessageSeller={(id, name, uni, ctx) =>
                      handleOpenConversation(id, name, uni, ctx)
                    }
                    onCallSeller={(id, name, uni, ctx, callType) =>
                      handleStartCall({
                        participantId: id,
                        participantName: name,
                        participantUniversity: uni,
                        contextTag: ctx,
                        callType,
                      })
                    }
                  />
                )}

                {activeMode === 'lostfound' && (
                  <LostFoundView
                    user={currentUser}
                    items={lostFoundItems}
                    selectedUniversityId={selectedUniversityId}
                    language={language}
                    openReportSignal={reportSignal}
                    initialCaseId={deepLostFoundId}
                    onClearInitialCase={() => setDeepLostFoundId(null)}
                    onSelectUniversity={setSelectedUniversityId}
                    onOpenSettings={() => setSettingsOpen(true)}
                    onReportItem={handleReportLostFound}
                    onConfirmClaim={(itemId) =>
                      setLostFoundItems((prev) =>
                        prev.map((item) =>
                          item.id === itemId ? { ...item, status: 'claimed' } : item
                        )
                      )
                    }
                    onMessageReporter={(id, name, uni, ctx) =>
                      handleOpenConversation(id, name, uni, ctx)
                    }
                    onCallReporter={(id, name, uni, ctx, callType) =>
                      handleStartCall({
                        participantId: id,
                        participantName: name,
                        participantUniversity: uni,
                        contextTag: ctx,
                        callType,
                      })
                    }
                  />
                )}
              </div>
            </main>
          )}

          <MobileBottomBar
            activeMode={activeMode}
            activeSection={activeSection}
            language={language}
            unreadMessagesCount={unreadMessagesCount}
            cartItemCount={cartItemCount}
            onSelectSection={setActiveSection}
            onOpenMessages={() => setMessagesOpen(true)}
            onOpenCart={() => setCartOpen(true)}
            onPrimaryAction={handleSidebarPrimaryAction}
          />
        </div>
      )}

      <PostDetailModal
        post={selectedPost}
        currentUser={currentUser}
        language={language}
        onClose={() => setSelectedPostId(null)}
        onToggleLike={handleToggleLikePost}
        onToggleShare={handleToggleSharePost}
        onToggleBookmark={handleToggleBookmarkPost}
        onAddComment={handleAddCommentPost}
        onViewPersonProfile={(authorId) => setViewedPersonId(authorId)}
        onMessageAuthor={(post) =>
          handleOpenConversation(
            post.authorId,
            post.authorName,
            post.universityShort,
            `Campus Feed · ${post.title || post.topic}`
          )
        }
        onCallAuthor={(post, callType) =>
          handleStartCall({
            participantId: post.authorId,
            participantName: post.authorName,
            participantAvatarUrl: post.authorAvatarUrl,
            participantUniversity: post.universityShort,
            contextTag: `Campus Feed · ${post.title || post.topic}`,
            callType,
          })
        }
      />

      <NotificationsDrawer
        open={notificationsOpen}
        notifications={notifications}
        onMarkAllRead={() =>
          setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })))
        }
        onSelectNotification={handleSelectNotification}
        onClose={() => setNotificationsOpen(false)}
      />

      <MessagesDrawer
        open={messagesOpen}
        conversations={conversations}
        activeConversationId={activeChatId}
        onSelectConversation={(id) => {
          setActiveChatId(id);
          setConversations((prev) =>
            prev.map((c) => (c.id === id ? { ...c, unreadCount: 0 } : c))
          );
        }}
        onSendMessage={handleSendMessage}
        onStartCall={(chat, callType) =>
          handleStartCall({
            participantId: chat.participantId,
            participantName: chat.participantName,
            participantAvatarUrl: chat.participantAvatarUrl,
            participantUniversity: chat.participantUniversity,
            contextTag: chat.contextTag,
            callType,
          })
        }
        onClose={() => setMessagesOpen(false)}
      />

      <CallModal
        call={activeCall}
        onEndCall={handleEndCall}
        onOpenChatFromCall={(call) => {
          setActiveCall(null);
          handleOpenConversation(
            call.participantId,
            call.participantName,
            call.participantUniversity,
            call.contextTag
          );
        }}
      />

      <CartDrawer
        open={cartOpen}
        cart={cart}
        onUpdateQty={(itemId, delta) =>
          setCart((prev) =>
            prev
              .map((entry) =>
                entry.item.id === itemId
                  ? { ...entry, quantity: entry.quantity + delta }
                  : entry
              )
              .filter((entry) => entry.quantity > 0)
          )
        }
        onRemoveItem={(itemId) =>
          setCart((prev) => prev.filter((entry) => entry.item.id !== itemId))
        }
        onClearCart={() => setCart([])}
        onClose={() => setCartOpen(false)}
      />

      <ProfileModal
        open={profileOpen}
        language={language}
        user={currentUser}
        onSwitchPersona={setCurrentUser}
        onUpdateAvatar={(newUrl) =>
          setCurrentUser((prev) => ({ ...prev, avatarUrl: newUrl }))
        }
        onOpenDesignSystem={() => setDesignSystemOpen(true)}
        onOpenSettings={() => setSettingsOpen(true)}
        onSignOut={() => {
          setProfileOpen(false);
          setScreen('landing');
        }}
        onClose={() => setProfileOpen(false)}
      />

      <SettingsModal
        isOpen={settingsOpen}
        user={screen === 'workspace' ? currentUser : undefined}
        theme={theme}
        language={language}
        sidebarCollapsed={sidebarCollapsed}
        onChangeTheme={setTheme}
        onChangeLanguage={setLanguage}
        onToggleSidebarCollapsed={setSidebarCollapsed}
        onOpenProfile={screen === 'workspace' ? () => setProfileOpen(true) : undefined}
        onClose={() => setSettingsOpen(false)}
      />

      <PersonProfileModal
        person={viewedPerson}
        posts={posts}
        onToggleConnect={(peerId) =>
          setPeers((prev) =>
            prev.map((p) => (p.id === peerId ? { ...p, connected: !p.connected } : p))
          )
        }
        onMessagePerson={(peer) =>
          handleOpenConversation(
            peer.id,
            peer.name,
            peer.universityShort,
            `Friend Connect · ${peer.department}`
          )
        }
        onCallPerson={(peer, callType) =>
          handleStartCall({
            participantId: peer.id,
            participantName: peer.name,
            participantAvatarUrl: peer.avatarUrl,
            participantUniversity: `${peer.universityShort} · ${peer.department}`,
            contextTag: 'Peer Profile Call',
            callType,
          })
        }
        onOpenPostDetail={(post) => setSelectedPostId(post.id)}
        onClose={() => setViewedPersonId(null)}
      />

      <DesignSystemModal
        open={designSystemOpen}
        onClose={() => setDesignSystemOpen(false)}
      />
    </>
  );
}
