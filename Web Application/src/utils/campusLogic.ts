import {
  AccountRole,
  ActivityHistoryEntry,
  AppNotification,
  AuthTab,
  CampusCommunity,
  CartItem,
  InternshipOpportunity,
  LostFoundItem,
  LostFoundStatus,
  MarketplaceCategory,
  MarketplaceItem,
  MediaFeedFilter,
  PeerStudent,
  SellerTypeFilter,
  SocialPost,
  SocialTopic,
} from '../types/campus';

export interface SocialFilterOptions {
  universityId: string;
  topic: SocialTopic;
  mediaFilter?: MediaFeedFilter;
  searchQuery: string;
  sortBy: 'recent' | 'popular';
}

export function filterSocialPosts(
  posts: SocialPost[],
  options: SocialFilterOptions
): SocialPost[] {
  const query = options.searchQuery.trim().toLowerCase();
  const mediaFilter = options.mediaFilter ?? 'all';

  const filtered = posts.filter((post) => {
    if (options.universityId !== 'all' && post.universityId !== options.universityId) {
      return false;
    }
    if (options.topic !== 'All' && post.topic !== options.topic) {
      return false;
    }
    if (mediaFilter === 'image' && post.mediaType !== 'image') {
      return false;
    }
    if (mediaFilter === 'video' && post.mediaType !== 'video') {
      return false;
    }
    if (query.length > 0) {
      const haystack = `${post.title ?? ''} ${post.content} ${post.authorName} ${post.universityShort} ${post.topic} ${post.communityName ?? ''}`.toLowerCase();
      if (!haystack.includes(query)) {
        return false;
      }
    }
    return true;
  });

  return [...filtered].sort((a, b) => {
    if (options.sortBy === 'popular') {
      const scoreA = a.likes + a.reposts * 2 + a.comments.length;
      const scoreB = b.likes + b.reposts * 2 + b.comments.length;
      return scoreB - scoreA;
    }
    return b.timestampMs - a.timestampMs;
  });
}

export function getEffectiveUnitPriceEtb(item: MarketplaceItem, quantity: number): number {
  if (!item.bulkTiers || item.bulkTiers.length === 0) {
    return item.priceEtb;
  }
  const qty = Math.max(1, quantity);
  let matched = item.priceEtb;
  const sortedTiers = [...item.bulkTiers].sort((a, b) => a.minQty - b.minQty);
  for (const tier of sortedTiers) {
    if (qty >= tier.minQty) {
      matched = tier.priceEtb;
    }
  }
  return matched;
}

export function countUnreadNotifications(notifications: AppNotification[]): number {
  return notifications.filter((n) => n.unread).length;
}

export function filterCommunities(
  communities: CampusCommunity[],
  universityId: string,
  searchQuery: string
): CampusCommunity[] {
  const q = searchQuery.trim().toLowerCase();
  return communities.filter((c) => {
    if (universityId !== 'all' && c.universityId !== 'all' && c.universityId !== universityId) {
      return false;
    }
    if (q.length > 0) {
      const hay = `${c.name} ${c.category} ${c.universityShort} ${c.description}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

export function filterInternships(
  internships: InternshipOpportunity[],
  universityId: string,
  searchQuery: string
): InternshipOpportunity[] {
  const q = searchQuery.trim().toLowerCase();
  return internships.filter((item) => {
    if (universityId !== 'all' && item.universityId !== universityId) {
      return false;
    }
    if (q.length > 0) {
      const hay = `${item.title} ${item.organization} ${item.location} ${item.type} ${item.description}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

export interface PeerFilterOptions {
  universityId: string;
  connectionFilter: 'all' | 'connected' | 'discover';
  searchQuery: string;
}

export function filterPeerStudents(
  peers: PeerStudent[],
  options: PeerFilterOptions
): PeerStudent[] {
  const query = options.searchQuery.trim().toLowerCase();

  return peers.filter((peer) => {
    if (options.universityId !== 'all' && peer.universityId !== options.universityId) {
      return false;
    }
    if (options.connectionFilter === 'connected' && !peer.connected) {
      return false;
    }
    if (options.connectionFilter === 'discover' && peer.connected) {
      return false;
    }
    if (query.length > 0) {
      const haystack = `${peer.name} ${peer.department} ${peer.universityShort} ${peer.skills.join(' ')} ${peer.bio}`.toLowerCase();
      if (!haystack.includes(query)) {
        return false;
      }
    }
    return true;
  });
}

export interface MarketplaceFilterOptions {
  universityId: string;
  category: MarketplaceCategory;
  sellerType: SellerTypeFilter;
  searchQuery: string;
  sortBy: 'featured' | 'price-asc' | 'price-desc';
}

export function filterMarketplaceItems(
  items: MarketplaceItem[],
  options: MarketplaceFilterOptions
): MarketplaceItem[] {
  const query = options.searchQuery.trim().toLowerCase();

  const filtered = items.filter((item) => {
    if (options.universityId !== 'all' && item.universityId !== options.universityId) {
      return false;
    }
    if (options.category !== 'All' && item.category !== options.category) {
      return false;
    }
    if (options.sellerType !== 'all' && item.sellerType !== options.sellerType) {
      return false;
    }
    if (query.length > 0) {
      const haystack = `${item.title} ${item.description} ${item.sellerName} ${item.category} ${item.universityShort}`.toLowerCase();
      if (!haystack.includes(query)) {
        return false;
      }
    }
    return true;
  });

  if (options.sortBy === 'price-asc') {
    return [...filtered].sort((a, b) => a.priceEtb - b.priceEtb);
  }
  if (options.sortBy === 'price-desc') {
    return [...filtered].sort((a, b) => b.priceEtb - a.priceEtb);
  }
  return filtered;
}

export interface LostFoundFilterOptions {
  universityId: string;
  status: 'all' | LostFoundStatus;
  zoneId: string;
  searchQuery: string;
}

export function filterLostFoundItems(
  items: LostFoundItem[],
  options: LostFoundFilterOptions
): LostFoundItem[] {
  const query = options.searchQuery.trim().toLowerCase();

  return items.filter((item) => {
    if (options.universityId !== 'all' && item.universityId !== options.universityId) {
      return false;
    }
    if (options.status !== 'all' && item.status !== options.status) {
      return false;
    }
    if (options.zoneId !== 'all' && item.zoneId !== options.zoneId) {
      return false;
    }
    if (query.length > 0) {
      const haystack = `${item.title} ${item.description} ${item.locationDetail} ${item.reportedByName} ${item.category} ${item.distinguishingMarks ?? ''}`.toLowerCase();
      if (!haystack.includes(query)) {
        return false;
      }
    }
    return true;
  });
}

export interface LostFoundReportInput {
  title: string;
  locationDetail: string;
  incidentDateTime: string;
  description: string;
}

export function validateLostFoundReport(input: LostFoundReportInput): {
  valid: boolean;
  error?: string;
} {
  if (input.title.trim().length < 4) {
    return { valid: false, error: 'Enter a clear item name (at least 4 characters).' };
  }
  if (input.locationDetail.trim().length < 3) {
    return { valid: false, error: 'Specify the exact campus building, hall, or landmark.' };
  }
  if (input.incidentDateTime.trim().length < 3) {
    return { valid: false, error: 'Provide the approximate date and time lost or found.' };
  }
  if (input.description.trim().length < 6) {
    return { valid: false, error: 'Add brief identifying details so the owner can verify.' };
  }
  return { valid: true };
}

export function buildActivityHistory(params: {
  userId: string;
  posts: SocialPost[];
  marketItems: MarketplaceItem[];
  lostFoundItems: LostFoundItem[];
}): ActivityHistoryEntry[] {
  const entries: ActivityHistoryEntry[] = [];

  params.posts.forEach((p) => {
    if (p.authorId === params.userId || p.bookmarkedByMe || p.likedByMe) {
      entries.push({
        id: `hist-post-${p.id}`,
        section: 'Social',
        title: p.title || p.content.slice(0, 60),
        subtitle: `${p.universityShort} · ${p.topic} · By ${p.authorName}`,
        timestamp: p.createdAt,
        statusLabel:
          p.authorId === params.userId
            ? 'Published Post'
            : p.bookmarkedByMe
            ? 'Saved Post'
            : 'Liked Post',
      });
    }
  });

  params.marketItems.forEach((m) => {
    if (m.sellerId === params.userId) {
      entries.push({
        id: `hist-mkt-${m.id}`,
        section: 'Marketplace',
        title: m.title,
        subtitle: `${m.universityShort} · ${formatEtb(m.priceEtb)}`,
        timestamp: m.createdAt,
        statusLabel: 'Active Listing',
      });
    }
  });

  params.lostFoundItems.forEach((lf) => {
    if (lf.reportedById === params.userId) {
      entries.push({
        id: `hist-lf-${lf.id}`,
        section: 'Lost & Found',
        title: lf.title,
        subtitle: `${lf.universityShort} · ${lf.locationDetail}`,
        timestamp: lf.reportedAt,
        statusLabel:
          lf.status === 'claimed'
            ? 'Returned & Verified'
            : lf.status === 'found'
            ? 'Found Report'
            : 'Lost Report',
      });
    }
  });

  return entries;
}

export interface CartSummary {
  itemCount: number;
  subtotalEtb: number;
  campusEscrowFeeEtb: number;
  totalEtb: number;
}

export function calculateCartSummary(cart: CartItem[]): CartSummary {
  const itemCount = cart.reduce((sum, entry) => sum + Math.max(0, entry.quantity), 0);
  const subtotalEtb = cart.reduce((sum, entry) => {
    const qty = Math.max(0, entry.quantity);
    const unitPrice = getEffectiveUnitPriceEtb(entry.item, qty);
    return sum + unitPrice * qty;
  }, 0);
  // 2% buyer protection escrow fee capped at 250 ETB when cart has items
  const campusEscrowFeeEtb =
    subtotalEtb > 0 ? Math.min(250, Math.round(subtotalEtb * 0.02)) : 0;
  return {
    itemCount,
    subtotalEtb,
    campusEscrowFeeEtb,
    totalEtb: subtotalEtb + campusEscrowFeeEtb,
  };
}

export function formatEtb(amount: number): string {
  return `${new Intl.NumberFormat('en-US').format(Math.round(amount))} ETB`;
}

export function generateHandoverCode(universityShort: string, seedNumber: number): string {
  const prefix = universityShort.replace(/[^A-Za-z]/g, '').slice(0, 3).toUpperCase() || 'CMP';
  const digits = String((Math.abs(seedNumber) % 900) + 100);
  return `${prefix}-${digits}`;
}

export function verifyHandoverCode(expectedCode: string, enteredCode: string): boolean {
  const normalizedExpected = expectedCode.trim().toUpperCase();
  const normalizedEntered = enteredCode.trim().toUpperCase();
  if (!normalizedExpected || !normalizedEntered) {
    return false;
  }
  return normalizedExpected === normalizedEntered;
}

export interface AuthFormInput {
  tab: AuthTab;
  role: AccountRole;
  fullName: string;
  email: string;
  password: string;
  universityId: string;
  studentOrLicenseId: string;
}

export interface AuthValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof AuthFormInput, string>>;
}

export function validateAuthForm(input: AuthFormInput): AuthValidationResult {
  const errors: Partial<Record<keyof AuthFormInput, string>> = {};
  const emailTrimmed = input.email.trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailTrimmed || !emailRegex.test(emailTrimmed)) {
    errors.email = 'Enter a valid university or business email address.';
  }

  if (input.password.trim().length < 6) {
    errors.password = 'Password must be at least 6 characters.';
  }

  if (input.tab === 'register') {
    if (input.fullName.trim().length < 2) {
      errors.fullName =
        input.role === 'vendor'
          ? 'Enter your company or shop name.'
          : 'Enter your full student name.';
    }
    if (!input.universityId) {
      errors.universityId = 'Select your primary university campus.';
    }
    if (input.studentOrLicenseId.trim().length < 4) {
      errors.studentOrLicenseId =
        input.role === 'vendor'
          ? 'Enter your business license or campus booth ID.'
          : 'Enter your student ID number (e.g. AAU/ETS/1428/14).';
    }
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function filterUniversitiesByQuery(
  universities: { id: string; shortName: string; name: string; amharicName?: string; city: string }[],
  query: string
) {
  const q = query.trim().toLowerCase();
  if (!q) return universities;
  return universities.filter((u) => {
    const hay = `${u.shortName} ${u.name} ${u.amharicName ?? ''} ${u.city}`.toLowerCase();
    return hay.includes(q);
  });
}

export function toggleThemeValue(current: 'dark' | 'light'): 'dark' | 'light' {
  return current === 'dark' ? 'light' : 'dark';
}

export function toggleLanguageValue(current: 'en' | 'am'): 'en' | 'am' {
  return current === 'en' ? 'am' : 'en';
}
