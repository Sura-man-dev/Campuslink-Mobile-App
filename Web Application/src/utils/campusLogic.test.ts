import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildActivityHistory,
  calculateCartSummary,
  countUnreadNotifications,
  filterCommunities,
  filterInternships,
  filterLostFoundItems,
  filterMarketplaceItems,
  filterPeerStudents,
  filterSocialPosts,
  formatEtb,
  generateHandoverCode,
  getEffectiveUnitPriceEtb,
  validateAuthForm,
  validateLostFoundReport,
  verifyHandoverCode,
} from './campusLogic';
import {
  INITIAL_COMMUNITIES,
  INITIAL_INTERNSHIPS,
  INITIAL_LOST_FOUND_ITEMS,
  INITIAL_MARKETPLACE_ITEMS,
  INITIAL_NOTIFICATIONS,
  INITIAL_PEER_STUDENTS,
  INITIAL_SOCIAL_POSTS,
} from '../data/seedData';

test('filterSocialPosts filters by university, topic, mediaFilter, and sort order', () => {
  const aauInternships = filterSocialPosts(INITIAL_SOCIAL_POSTS, {
    universityId: 'aau',
    topic: 'Internships',
    searchQuery: '',
    sortBy: 'recent',
  });
  assert.equal(aauInternships.length, 1);
  assert.equal(aauInternships[0].id, 'post-101');

  const videosOnly = filterSocialPosts(INITIAL_SOCIAL_POSTS, {
    universityId: 'all',
    topic: 'All',
    mediaFilter: 'video',
    searchQuery: '',
    sortBy: 'recent',
  });
  assert.equal(videosOnly.length, 2);
  assert.ok(videosOnly.every((p) => p.mediaType === 'video'));

  const popular = filterSocialPosts(INITIAL_SOCIAL_POSTS, {
    universityId: 'all',
    topic: 'All',
    searchQuery: '',
    sortBy: 'popular',
  });
  assert.equal(popular[0].id, 'post-103');
});

test('getEffectiveUnitPriceEtb resolves Alibaba tiered bulk discounts', () => {
  const laptop = INITIAL_MARKETPLACE_ITEMS[0];
  assert.equal(getEffectiveUnitPriceEtb(laptop, 1), 42500);
  assert.equal(getEffectiveUnitPriceEtb(laptop, 3), 40500);
  assert.equal(getEffectiveUnitPriceEtb(laptop, 6), 38800);
});

test('countUnreadNotifications counts unread alerts accurately', () => {
  assert.equal(countUnreadNotifications(INITIAL_NOTIFICATIONS), 3);
  const allRead = INITIAL_NOTIFICATIONS.map((n) => ({ ...n, unread: false }));
  assert.equal(countUnreadNotifications(allRead), 0);
});

test('filterCommunities and filterInternships filter by campus and search query', () => {
  const aauComms = filterCommunities(INITIAL_COMMUNITIES, 'aau', '');
  assert.ok(aauComms.some((c) => c.id === 'comm-1'));
  assert.ok(aauComms.some((c) => c.id === 'comm-2'));

  const astuInterns = filterInternships(INITIAL_INTERNSHIPS, 'astu', 'Safaricom');
  assert.equal(astuInterns.length, 1);
  assert.equal(astuInterns[0].id, 'int-2');
});

test('filterPeerStudents filters by university, connection status, and skill search', () => {
  const connected = filterPeerStudents(INITIAL_PEER_STUDENTS, {
    universityId: 'all',
    connectionFilter: 'connected',
    searchQuery: '',
  });
  assert.equal(connected.length, 2);

  const astuSearch = filterPeerStudents(INITIAL_PEER_STUDENTS, {
    universityId: 'astu',
    connectionFilter: 'discover',
    searchQuery: 'esp32',
  });
  assert.equal(astuSearch.length, 1);
  assert.equal(astuSearch[0].id, 'user-hana');
});

test('filterMarketplaceItems distinguishes student P2P and verified vendor shops', () => {
  const vendorsOnly = filterMarketplaceItems(INITIAL_MARKETPLACE_ITEMS, {
    universityId: 'all',
    category: 'All',
    sellerType: 'vendor',
    searchQuery: '',
    sortBy: 'featured',
  });
  assert.ok(vendorsOnly.length >= 4);
  assert.ok(vendorsOnly.every((item) => item.sellerType === 'vendor'));

  const sortedAsc = filterMarketplaceItems(INITIAL_MARKETPLACE_ITEMS, {
    universityId: 'all',
    category: 'All',
    sellerType: 'all',
    searchQuery: '',
    sortBy: 'price-asc',
  });
  assert.ok(sortedAsc[0].priceEtb <= sortedAsc[sortedAsc.length - 1].priceEtb);
});

test('filterLostFoundItems filters by campus zone and status', () => {
  const zoneLib = filterLostFoundItems(INITIAL_LOST_FOUND_ITEMS, {
    universityId: 'all',
    status: 'found',
    zoneId: 'zone-lib',
    searchQuery: '',
  });
  assert.equal(zoneLib.length, 1);
  assert.equal(zoneLib[0].id, 'lf-1');
});

test('validateLostFoundReport enforces title, location, date/time, and identifying description', () => {
  const bad = validateLostFoundReport({
    title: 'Key',
    locationDetail: '6k',
    incidentDateTime: '',
    description: 'lost',
  });
  assert.equal(bad.valid, false);
  assert.ok(bad.error);

  const good = validateLostFoundReport({
    title: 'Silver Dorm Key & ID',
    locationDetail: '6 Kilo Main Library 2nd Floor',
    incidentDateTime: 'Today 10:15 AM',
    description: 'Blue lanyard attached with dorm tag B12-204',
  });
  assert.equal(good.valid, true);
});

test('buildActivityHistory aggregates social, marketplace, and lost-found activity', () => {
  const history = buildActivityHistory({
    userId: 'user-student-1',
    posts: INITIAL_SOCIAL_POSTS,
    marketItems: INITIAL_MARKETPLACE_ITEMS,
    lostFoundItems: INITIAL_LOST_FOUND_ITEMS,
  });
  assert.ok(history.some((h) => h.section === 'Social'));
  assert.ok(history.some((h) => h.section === 'Lost & Found'));
});

test('calculateCartSummary computes ETB subtotal with bulk tiers, capped escrow fee, and total', () => {
  const empty = calculateCartSummary([]);
  assert.equal(empty.totalEtb, 0);
  assert.equal(empty.itemCount, 0);

  const laptop = INITIAL_MARKETPLACE_ITEMS[0]; // 42,500 ETB
  const summary = calculateCartSummary([
    { item: laptop, quantity: 1 },
  ]);
  assert.equal(summary.itemCount, 1);
  assert.equal(summary.subtotalEtb, 42500);
  assert.equal(summary.campusEscrowFeeEtb, 250);
  assert.equal(summary.totalEtb, 42750);
  assert.equal(formatEtb(summary.totalEtb), 'ETB 42,750');
});

test('handover code generation and verification handles case-insensitive input', () => {
  const code = generateHandoverCode('aau', 482);
  assert.equal(code, 'AAU-582');
  assert.equal(verifyHandoverCode('AAU-482', ' aau-482 '), true);
  assert.equal(verifyHandoverCode('AAU-482', 'WRONG-1'), false);
});

import {
  filterUniversitiesByQuery,
  toggleLanguageValue,
  toggleThemeValue,
} from './campusLogic';
import { ETHIOPIAN_UNIVERSITIES } from '../data/seedData';

test('validateAuthForm catches missing registration fields and accepts valid input', () => {
  const invalidRegister = validateAuthForm({
    tab: 'register',
    role: 'student',
    firstName: 'A',
    lastName: '',
    email: 'not-an-email',
    password: '123',
    universityId: '',
    departmentOrCategory: '',
  });
  assert.equal(invalidRegister.valid, false);
  assert.ok(invalidRegister.errors.email);
  assert.ok(invalidRegister.errors.password);
  assert.ok(invalidRegister.errors.firstName);
  assert.ok(invalidRegister.errors.lastName);
  assert.ok(invalidRegister.errors.departmentOrCategory);

  const validLogin = validateAuthForm({
    tab: 'login',
    role: 'student',
    firstName: '',
    lastName: '',
    email: 'selamawit.tadesse@aau.edu.et',
    password: 'campuspass',
    universityId: 'aau',
    departmentOrCategory: '',
  });
  assert.equal(validLogin.valid, true);
});

test('ETHIOPIAN_UNIVERSITIES covers Ethiopian public universities and filterUniversitiesByQuery matches Amharic and English names', () => {
  assert.ok(ETHIOPIAN_UNIVERSITIES.length >= 25);
  const aastuMatches = filterUniversitiesByQuery(ETHIOPIAN_UNIVERSITIES, 'AASTU');
  assert.equal(aastuMatches.length, 1);
  assert.equal(aastuMatches[0].id, 'aastu');

  const amharicMatches = filterUniversitiesByQuery(ETHIOPIAN_UNIVERSITIES, 'መቐለ');
  assert.equal(amharicMatches.length, 1);
  assert.equal(amharicMatches[0].id, 'mu');

  assert.equal(toggleThemeValue('dark'), 'light');
  assert.equal(toggleThemeValue('light'), 'dark');
  assert.equal(toggleLanguageValue('en'), 'am');
  assert.equal(toggleLanguageValue('am'), 'en');
});
