export type AppScreen = 'landing' | 'auth' | 'workspace';

export type WorkspaceMode = 'social' | 'marketplace' | 'lostfound';

export type SidebarSection =
  | 'home'
  | 'create-post'
  | 'communities'
  | 'connect'
  | 'chat'
  | 'internships'
  | 'history'
  | 'more';

export type AccountRole = 'student' | 'vendor';

export type AuthTab = 'login' | 'register';

export type AppTheme = 'dark' | 'light';

export type AppLanguage = 'en' | 'am';

export interface University {
  id: string;
  shortName: string;
  name: string;
  amharicName?: string;
  city: string;
  campuses: string[];
  studentCountLabel: string;
}

export interface UserProfile {
  id: string;
  name: string;
  handle: string;
  email: string;
  role: AccountRole;
  universityId: string;
  departmentOrCategory: string;
  studentOrLicenseId: string;
  verified: boolean;
  avatarInitials: string;
  avatarUrl?: string;
  bio: string;
}

export interface PeerStudent {
  id: string;
  name: string;
  handle: string;
  avatarInitials: string;
  avatarUrl?: string;
  universityId: string;
  universityShort: string;
  department: string;
  academicYear: string;
  skills: string[];
  bio: string;
  mutualConnections: number;
  connected: boolean;
  verified: boolean;
}

export interface CampusCommunity {
  id: string;
  name: string;
  universityId: string;
  universityShort: string;
  category:
    | 'Technology'
    | 'Campus Clubs'
    | 'Careers & Internships'
    | 'Sports & Arts'
    | 'Freshman Support';
  memberCount: number;
  joined: boolean;
  description: string;
  creatorName: string;
}

export interface InternshipOpportunity {
  id: string;
  title: string;
  organization: string;
  universityId: string;
  universityShort: string;
  location: string;
  type: 'Internship' | 'Graduate Trainee' | 'Lab Fellowship';
  stipendLabel: string;
  deadline: string;
  description: string;
  applied: boolean;
}

export type SocialTopic =
  | 'All'
  | 'Campus News'
  | 'Student Life'
  | 'Internships'
  | 'Communities'
  | 'Events';

export type MediaFeedFilter = 'all' | 'image' | 'video';

export type SampleVideoPreset = 'career-expo' | 'robotics-drone' | 'campus-shuttle';

export interface PostComment {
  id: string;
  authorId?: string;
  authorName: string;
  authorHandle: string;
  authorAvatarUrl?: string;
  universityShort: string;
  content: string;
  createdAt: string;
}

export interface SocialPost {
  id: string;
  authorId: string;
  authorName: string;
  authorHandle: string;
  authorAvatarUrl?: string;
  authorRole: AccountRole;
  universityId: string;
  universityShort: string;
  topic: Exclude<SocialTopic, 'All'>;
  communityName?: string;
  title?: string;
  content: string;
  mediaUrl?: string;
  mediaType?: 'image' | 'video';
  videoPreset?: SampleVideoPreset;
  videoDurationSec?: number;
  viewsCount?: number;
  mediaCaption?: string;
  createdAt: string;
  timestampMs: number;
  likes: number;
  likedByMe: boolean;
  reposts: number;
  repostedByMe: boolean;
  bookmarkedByMe: boolean;
  comments: PostComment[];
}

export type MarketplaceCategory =
  | 'All'
  | 'Electronics'
  | 'Textbooks & Notes'
  | 'Services & Printing'
  | 'Dorm & Living'
  | 'Food & Coffee';

export type SellerTypeFilter = 'all' | 'student' | 'vendor';

export interface ProductAngleImage {
  label: string;
  url: string;
}

export interface BulkPriceTier {
  minQty: number;
  label: string;
  priceEtb: number;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface VendorStore {
  id: string;
  name: string;
  handle: string;
  universityId: string;
  universityShort: string;
  category: string;
  verified: boolean;
  tradeLicenseNo: string;
  locationOnCampus: string;
  responseTime: string;
  rating: number;
  completedOrders: number;
  description: string;
}

export interface MarketplaceItem {
  id: string;
  title: string;
  description: string;
  priceEtb: number;
  unitLabel: string;
  minOrderQty: number;
  category: Exclude<MarketplaceCategory, 'All'>;
  sellerType: AccountRole;
  sellerId: string;
  sellerName: string;
  sellerVerified: boolean;
  universityId: string;
  universityShort: string;
  condition: 'New' | 'Like New' | 'Used - Good' | 'Campus Service';
  stockStatus: 'In Stock' | 'Available Daily' | 'Single Item';
  imageUrl?: string;
  galleryAngles?: ProductAngleImage[];
  bulkTiers?: BulkPriceTier[];
  specs?: ProductSpec[];
  visualAccent: 'teal' | 'amber' | 'slate';
  createdAt: string;
}

export interface CartItem {
  item: MarketplaceItem;
  quantity: number;
}

export type LostFoundStatus = 'lost' | 'found' | 'claimed';

export interface CampusZone {
  id: string;
  name: string;
  shortLabel: string;
  xPercent: number;
  yPercent: number;
}

export interface LostFoundItem {
  id: string;
  status: LostFoundStatus;
  title: string;
  description: string;
  category: 'Electronics' | 'ID & Documents' | 'Keys & Access' | 'Bags & Books' | 'Personal';
  universityId: string;
  universityShort: string;
  zoneId: string;
  locationDetail: string;
  incidentDateTime: string;
  distinguishingMarks?: string;
  contactPhone?: string;
  imageUrl?: string;
  reportedById: string;
  reportedByName: string;
  reportedAt: string;
  rewardEtb?: number;
  handoverCode: string;
  dropoffPoint: string;
  visualTone: 'amber' | 'teal' | 'slate';
}

export interface ChatMessage {
  id: string;
  senderId: string;
  senderName: string;
  text: string;
  sentAt: string;
  isMine: boolean;
}

export interface ChatConversation {
  id: string;
  participantId: string;
  participantName: string;
  participantAvatarUrl?: string;
  participantRole: AccountRole;
  participantUniversity: string;
  contextTag: string;
  unreadCount: number;
  messages: ChatMessage[];
}

export interface AppNotification {
  id: string;
  category: 'social' | 'marketplace' | 'lostfound' | 'call';
  title: string;
  body: string;
  timestamp: string;
  unread: boolean;
  targetMode: WorkspaceMode;
  targetPostId?: string;
  targetProductId?: string;
  targetLostFoundId?: string;
}

export interface ActiveCallSession {
  id: string;
  participantId: string;
  participantName: string;
  participantAvatarUrl?: string;
  participantUniversity: string;
  contextTag: string;
  callType: 'audio' | 'video';
}

export interface ActivityHistoryEntry {
  id: string;
  section: 'Social' | 'Marketplace' | 'Lost & Found';
  title: string;
  subtitle: string;
  timestamp: string;
  statusLabel: string;
}
